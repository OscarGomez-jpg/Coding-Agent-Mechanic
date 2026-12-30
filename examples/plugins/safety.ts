// Ejemplo: copialo a tu ~/.config/opencode/plugins/safety.ts y ajustá <HUB> (ruta absoluta de tu clon del hub).
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { basename, join } from "node:path"
import { Plugin } from "@opencode/plugin"

// Guards duros del agente autónomo (fuente: <HUB>/memory/global/profile.md).
// Tercera capa tras policies (tool.use) y permisos: actúan sobre el comando completo,
// p. ej. pipes concatenados que el scanner de permisos divide en subcomandos.
// OJO: este hook es SINCRONICO a proposito (execFileSync/readFileSync): un throw
// dentro de un callback async puede no ser esperado por el runtime y perderse.
const DANGEROUS_PATTERNS: RegExp[] = [
  // Borrado recursivo / destructivo de disco
  /\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r|\brm\s+-[a-z]*r\b|\brm\s+--recursive\b/,
  /\bdd\s+if=.*of=\/dev\//,
  />\s*\/dev\/(sda|sdb|nvme|mmcblk)/,
  /\bmkfs\.\w+\s+\/dev\//,
  /\bchmod\s+.*777/,
  /:\(\)\s*\{.*\}/,
  /\b(sudo|shutdown|reboot|poweroff)\b/,
  // Red ejecutando código
  /\b(curl|wget)\b.*\|\s*(bash|sh|zsh)\b/,
  /\b(curl|wget)\b.*\b(bash|sh|zsh)\b/,
  // Git destructivo
  /\bgit\s+push\b.*(--force\b|-f\b|\+HEAD:)/,
  /\bgit\s+push\b.*\b(main|master)\b/,
  /\bgit\s+reset\s+--hard\b/,
  // Secretos por shell (incluye grep/sed/awk: liberar grep no es liberar .env)
  /\b(cat|less|head|tail|cp|mv|nano|vim|vi|code|open|grep|rg|sed|awk)\b[^|;&]*\.env(\.|$|\s|["'])/,
  /\b(cat|less|head|tail|grep|rg|sed|awk|cp|mv)\b[^|;&]*(\.ssh\/|id_rsa|id_ed25519|\.pem\b)/,
  // cp/mv hacia o desde rutas del sistema (dentro del proyecto están liberados)
  /\b(cp|mv)\b[^|;&]*\s\/(etc|usr|bin|sbin|boot|dev|proc|sys)(\/|\s|$)/,
  // Infra destructiva y volcado de entorno (el resto de CLIs del proyecto corren libres)
  /\b(docker|podman)\s+(rm|rmi|volume\s+rm)\b/,
  /\bterraform\s+destroy\b/,
  /\bkubectl\s+delete\b/,
  /(^|[;&|]\s*)(printenv|env)(\s+-0)?\s*(;|\||&&|$)/,
  // SQL destructivo
  /\bDROP\s+(TABLE|DATABASE)\b/i,
  /\bTRUNCATE\s+TABLE\b/i,
]

// Gate pre-push: ningún `git push` del agente sale sin sello aprobado del
// subagente push-reviewer, ligado al HEAD exacto y con menos de 24 h.
// Sello: <HUB>/reports/<basename-del-toplevel>/.review-stamp.json
const HUB_REPORTS = "<HUB>/reports" // <HUB>: ruta absoluta de tu clon del hub — reemplazala al instalar
const STAMP_MAX_AGE_MS = 24 * 60 * 60 * 1000

function gitOut(cwd: string, args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", timeout: 15000 }).trim()
}

function assertPushStamp(cwd: string): void {
  let top: string
  let head: string
  try {
    top = gitOut(cwd, ["rev-parse", "--show-toplevel"])
    head = gitOut(cwd, ["rev-parse", "HEAD"])
  } catch {
    throw new Error(`push bloqueado (gate push-reviewer): no se pudo determinar repo/HEAD desde ${cwd}`)
  }

  const stampPath = join(HUB_REPORTS, basename(top), ".review-stamp.json")
  const block = (why: string) =>
    new Error(
      `push bloqueado (gate push-reviewer): ${why}. ` +
        `Lanza el subagente push-reviewer antes de cualquier push; el sello va en ${stampPath}`,
    )

  let stamp: {
    verdict?: unknown
    head?: unknown
    worktree?: unknown
    timestamp?: unknown
    findings?: unknown
  }
  try {
    stamp = JSON.parse(readFileSync(stampPath, "utf8"))
  } catch {
    throw block("falta el sello de revisión")
  }
  if (stamp.verdict !== "approved") {
    const findings = Array.isArray(stamp.findings) ? stamp.findings.join(" | ") : ""
    throw block(`el revisor no aprobó (verdict=${String(stamp.verdict)})${findings ? `: ${findings}` : ""}`)
  }
  if (stamp.head !== head) {
    throw block(`el sello es de otro commit (sello=${String(stamp.head)}, HEAD=${head}); cualquier commit nuevo exige re-revisión`)
  }
  if (stamp.worktree !== top) {
    throw block(`el sello es de otro worktree (sello=${String(stamp.worktree)})`)
  }
  const age = Date.now() - Date.parse(String(stamp.timestamp ?? ""))
  if (!Number.isFinite(age) || age < 0 || age > STAMP_MAX_AGE_MS) {
    throw block("el sello expiró (>24 h); re-lanza push-reviewer")
  }
}

export default Plugin.define({
  id: "safety",
  async setup(ctx) {
    await ctx.tool.hook("execute.before", (event) => {
      if (event.tool !== "shell" && event.tool !== "bash") return

      const input = event.input as { command?: unknown; workdir?: unknown; cwd?: unknown } | undefined
      const command = typeof input?.command === "string" ? input.command : ""
      if (!command) return

      for (const pattern of DANGEROUS_PATTERNS) {
        if (pattern.test(command)) {
          throw new Error(`Blocked dangerous command (matched: ${pattern}): ${command.slice(0, 120)}`)
        }
      }

      if (/\bgit\s+push\b/.test(command)) {
        const cwd =
          (typeof input?.workdir === "string" && input.workdir) ||
          (typeof input?.cwd === "string" && input.cwd) ||
          ctx.location?.directory ||
          process.cwd()
        assertPushStamp(cwd)
      }
    })
  },
})
