#!/usr/bin/env python3
"""Validador mecánico del patrón de skills del hub (ver ../references/patron.md).

Uso: python3 validate_skill.py <skill-dir> [<skill-dir>...] [--strict]
Exit 0 si todas pasan (sin FAIL; con --strict, sin WARN), 1 en caso contrario.
Solo stdlib. Ejecutado por primera vez el 2026-12-16 contra skill-creator misma.
"""
import re
import sys
from pathlib import Path

ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MAX_LINES = 400
DESC_MIN, DESC_MAX = 40, 1024
REQUIRED_SECTIONS = [
    "cuándo usarla", "entradas", "procedimiento", "criterios de aceptación",
    "guards", "ejemplo", "errores comunes", "origen (memoria)",
]
SECRET_RES = [
    re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    re.compile(r"\bAKIA[0-9A-Z]{16}\b"),
    re.compile(r"\bghp_[A-Za-z0-9]{20,}\b"),
    re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b"),
    re.compile(r"\bsk-[A-Za-z0-9_-]{20,}\b"),
]
REF_RE = re.compile(r"\b(?:references|scripts|assets)/[\w./-]+")


def parse_frontmatter(text: str) -> dict:
    if not text.startswith("---"):
        return {}
    end = text.find("\n---", 3)
    if end == -1:
        return {}
    fm = {}
    for line in text[3:end].splitlines():
        m = re.match(r"^([A-Za-z_][\w-]*)\s*:\s*(.*)$", line)
        if m:
            fm[m.group(1)] = m.group(2).strip().strip('"').strip("'")
    return fm


def validate(skill_dir: Path, strict: bool) -> tuple[bool, list[str]]:
    fails: list[str] = []
    warns: list[str] = []
    sid = skill_dir.name

    if not ID_RE.match(sid) or len(sid) > 64:
        fails.append(f"ID '{sid}' no cumple ^[a-z0-9]+(-[a-z0-9]+)*$ (<=64)")
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.is_file():
        return False, [f"falta SKILL.md en {skill_dir}"]
    text = skill_md.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()

    fm = parse_frontmatter(text)
    if fm.get("name") != sid:
        fails.append(f"frontmatter name={fm.get('name')!r} != carpeta '{sid}'")
    desc = fm.get("description", "")
    if not (DESC_MIN <= len(desc) <= DESC_MAX):
        fails.append(f"description longitud {len(desc)} fuera de [{DESC_MIN},{DESC_MAX}]")
    if not any(l.startswith("# ") for l in lines):
        fails.append("falta título H1 (# ...)")
    if len(lines) > MAX_LINES:
        fails.append(f"SKILL.md tiene {len(lines)} líneas (> {MAX_LINES}); detalle a references/")
    low = text.lower()
    for sec in REQUIRED_SECTIONS:
        if sec not in low:
            fails.append(f"falta sección obligatoria '## {sec}'")

    # Referencias relativas citadas deben existir
    for ref in sorted(set(REF_RE.findall(text))):
        if not (skill_dir / ref).exists():
            fails.append(f"referencia citada inexistente: {ref}")

    # Secretos en Markdown (SKILL.md + references/)
    md_files = [skill_md] + sorted(skill_dir.glob("references/**/*.md"))
    for f in md_files:
        body = f.read_text(encoding="utf-8", errors="replace")
        for rx in SECRET_RES:
            if rx.search(body):
                fails.append(f"posible secreto en {f.relative_to(skill_dir)}: {rx.pattern}")
        if re.search(r"^/(home|Users)/[^/\s]+/", body, flags=re.MULTILINE):
            warns.append(f"ruta absoluta de un home ajeno en {f.relative_to(skill_dir)} (revisar que sea intencional)")
    if strict:
        fails.extend(f"WARN(strict): {w}" for w in warns)
        warns = []
    return not fails, fails + [f"WARN: {w}" for w in warns]


def main(argv: list[str]) -> int:
    strict = "--strict" in argv
    dirs = [Path(a) for a in argv if not a.startswith("--")]
    if not dirs:
        print("uso: validate_skill.py <skill-dir> [...] [--strict]")
        return 2
    all_ok = True
    for d in dirs:
        ok, issues = validate(d, strict)
        print(f"{'PASS' if ok else 'FAIL'}  {d}")
        for i in issues:
            print(f"   - {i}")
        all_ok = all_ok and ok
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
