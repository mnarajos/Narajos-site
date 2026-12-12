"""Generate dark overrides for light-only stylesheets.
usage: gen-dark.py PREFIX out.css file1.css file2.css ...
Each colour is inverted in lightness (hue kept), so text/background pairs keep
their contrast. Rules for diagrams are skipped: diagrams stay on white."""
import re, sys, colorsys

MODE, PREFIX, OUT, FILES = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
def is_accent(h):
    r, g, b, _ = parse_hex(h)
    H, L, S = colorsys.rgb_to_hls(r, g, b)
    return .44 < H < .57 and .2 <= L <= .34 and S > .42
SKIP = re.compile(r"@page|::selection")
ISLAND = "figure,.ks3-diagram,.ks3-diagram-panels,.ks3-states-model,.gas-model,.gas-exploration,.catchup-picture,.school-question-diagram,.school-evidence-visual,.ks-sequence-art,.trolley-setup,.writing-visual,.ks3-cell-diagrams,.enzyme-drawing,.dp-question,.topic-diagram-activity,.lesson-animation,.ks3-model,svg,canvas"
GUARD = f":not(:where({ISLAND}),:where({ISLAND}) *)" if MODE == "dark" else ""
PROPS = re.compile(r"^(color|background|background-color|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?(?:-color)?|outline(?:-color)?|box-shadow|text-decoration-color|accent-color|caret-color|--[\w-]+)$")
NAMED = {"white": "#ffffff", "black": "#000000"}

def parse_hex(h):
    h = h.lstrip("#")
    if len(h) in (3, 4): h = "".join(c * 2 for c in h)
    return int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255, (int(h[6:8], 16) / 255 if len(h) == 8 else None)

def invert(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    if l > .93: nl, s = .12 + (1 - l) * .6, min(s, .25)      # page and panel whites -> deep panel
    elif l > .8: nl, s = .17 + (.93 - l) * .5, min(s, .35)   # pale tints -> dark tints
    elif l < .32: nl = .9 - l * .45                            # dark ink and fills -> light
    else: nl = max(.62, 1 - l * .55)                           # mid tones -> lighter, keep readable
    s = min(s, .75)
    return colorsys.hls_to_rgb(h, nl, s)

def fmt(r, g, b, a=None):
    v = "#%02x%02x%02x" % tuple(round(max(0, min(1, x)) * 255) for x in (r, g, b))
    return v if a is None else v + "%02x" % round(a * 255)

def swap(value, prop=""):
    changed = False
    def hexrep(m):
        nonlocal changed
        h = m.group(0).lower()
        if len(h) == 4: h = "#" + "".join(c * 2 for c in h[1:])
        if is_accent(h): changed = True; return "var(--skin-accent)"
        if MODE == "light": return m.group(0)
        r, g, b, a = parse_hex(m.group(0)); changed = True
        H, L, S = colorsys.rgb_to_hls(r, g, b)
        if a is None and L > .955 and (prop.startswith("background") or prop in ("--surface", "--paper", "--card")): return "var(--skin-panel)"
        return fmt(*invert(r, g, b), a)
    def rgbrep(m):
        nonlocal changed
        parts = [p for p in re.split(r"[\s,/]+", m.group(2).strip()) if p]
        if MODE == "light": return m.group(0)
        try: r, g, b = (float(p) / 255 for p in parts[:3])
        except ValueError: return m.group(0)
        changed = True
        nr, ng, nb = invert(r, g, b)
        alpha = parts[3] if len(parts) > 3 else None
        body = ",".join(str(round(x * 255)) for x in (nr, ng, nb))
        return f"rgba({body},{alpha})" if alpha else f"rgb({body})"
    if "url(" in value or "gradient" in value: return None
    value = re.sub(r"#[0-9a-fA-F]{3,8}\b", hexrep, value)
    value = re.sub(r"\b(rgba?)\(([^)]+)\)", rgbrep, value)
    def named(m):
        nonlocal changed
        if MODE == "light": return m.group(0)
        changed = True
        if m.group(0).lower() == "white" and prop.startswith("background"): return "var(--skin-panel)"
        return fmt(*invert(*parse_hex(NAMED[m.group(0).lower()])[:3]))
    value = re.sub(r"\b(white|black)\b", named, value, flags=re.I)
    return value if changed else None

def blocks(css):
    """Yield (selector, body, at_rule_or_None) for top-level and one level of @media."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"""@(?:import|charset)\s+(?:url\([^)]*\)|"[^"]*"|'[^']*')[^;]*;""", "", css)
    i, n = 0, len(css)
    def read(i, media):
        while i < n:
            j = css.find("{", i)
            if j < 0: return n
            close_first = css.find("}", i)
            if media is not None and 0 <= close_first < j: return close_first + 1
            sel = css[i:j].strip()
            if sel.startswith("@"):
                if sel.startswith(("@media", "@supports")):
                    i = read(j + 1, sel); continue
                depth, k = 1, j + 1
                while k < n and depth:
                    depth += css[k] == "{"; depth -= css[k] == "}"; k += 1
                i = k; continue
            k = css.find("}", j)
            out.append((sel, css[j + 1:k], media))
            i = k + 1
        return n
    out = []
    read(0, None)
    return out

def scope(sel):
    plain, special = [], []
    for s in re.split(r",(?![^()]*\))", sel):
        s = s.strip()
        if not s: continue
        if re.match(r"^(:root|html)\b(?![\[.:#\w-])", s) and not re.match(r"^(:root|html)\s+\S", s): special.append(PREFIX)
        elif s.startswith("body"): special.append(PREFIX + s[4:])
        elif s.startswith(("html", ":root", ":is(html")): special.append(s.replace(" ", " " + PREFIX + " ", 1) if " " in s else PREFIX)
        else:
            m = re.search(r"(::[\w-]+(?:\([^)]*\))?|:(?:before|after))$", s)
            if m: special.append(PREFIX + " " + s[:m.start()] + GUARD + m.group(0))
            else: plain.append(s)
    if plain:
        if not GUARD: special += [PREFIX + " " + s for s in plain]
        elif len(plain) == 1: special.append(PREFIX + " " + plain[0] + GUARD)
        else: special.append(PREFIX + " :is(" + ",".join(plain) + ")" + GUARD)
    return ",".join(special)

lines = []
for path in FILES:
    lines.append(f"/* from {path.split('public/')[-1]} */")
    for sel, body, media in blocks(open(path).read()):
        if media and ("print" in media or "prefers-color-scheme" in media or "forced-colors" in media): continue
        if SKIP.search(sel): continue
        decls = []
        for d in re.split(r";(?![^()]*\))", body):
            if ":" not in d: continue
            prop, val = d.split(":", 1)
            prop, val = prop.strip(), val.strip()
            if not PROPS.match(prop): continue
            new = swap(val, prop)
            if new: decls.append(f"{prop}:{new}")
        if not decls: continue
        bg = [d for d in decls if d.startswith("background") and "var(--skin-accent)" in d]
        if bg:
            had = re.search(r"(?:^|;)\s*color\s*:\s*(#fff(?:fff)?|white)\b", body, re.I)
            decls = [d for d in decls if not d.startswith("color:")]
            if had or MODE == "dark": decls.append("color:var(--skin-on-accent)")
        rule = f"{scope(sel)}{{{';'.join(decls)}}}"
        lines.append(f"{media}{{{rule}}}" if media else rule)
open(OUT, "w").write("\n".join(lines) + "\n")
print(len(lines), "lines ->", OUT)
