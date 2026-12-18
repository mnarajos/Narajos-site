#!/usr/bin/env python3
"""Render the particle animations for the Year 9 Learn lessons.

Writes public/assets/animations/<name>.mp4 and <name>-poster.png:
  ionic-solid   solid salt: ions vibrate in fixed positions, so no current
  ionic-molten  molten salt: ions move freely, with a net drift to the electrodes
  ice-melting   ice melts: molecules leave their pattern, covalent bonds stay

Usage: python3 scripts/make-particle-animations.py [name ...]
Needs cairocffi, numpy and ffmpeg. Every motion is periodic, so each video loops
without a jump. Colours match the still figures (catchup-models.js).
"""
import math
import os
import random
import subprocess
import sys
import tempfile

import cairocffi as cairo
from scipy.optimize import linear_sum_assignment

W, H, FPS = 800, 450, 12
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "assets", "animations")

INK = "#263e4a"; TEAL = "#23656c"; RUST = "#98451e"; BLUE = "#23558c"; VIOLET = "#69447f"
POS_FILL, NEG_FILL = "#e7b783", "#cce4f1"
BG = "#ffffff"


def rgb(hex_):
    return tuple(int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5))


def new_surface():
    surface = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surface)
    ctx.set_source_rgb(*rgb(BG))
    ctx.paint()
    ctx.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL)
    return surface, ctx


def circle(ctx, x, y, r, fill, stroke, width=2, alpha=1.0):
    ctx.new_path()
    ctx.arc(x, y, r, 0, 2 * math.pi)
    ctx.set_source_rgba(*rgb(fill), alpha)
    ctx.fill_preserve()
    ctx.set_source_rgba(*rgb(stroke), alpha)
    ctx.set_line_width(width)
    ctx.stroke()


def line(ctx, x1, y1, x2, y2, colour, width=2, dash=None, alpha=1.0):
    ctx.new_path()
    ctx.set_source_rgba(*rgb(colour), alpha)
    ctx.set_line_width(width)
    ctx.set_dash(dash or [])
    ctx.move_to(x1, y1)
    ctx.line_to(x2, y2)
    ctx.stroke()
    ctx.set_dash([])


def text(ctx, x, y, string, size=17, colour=INK, bold=False, align="middle", alpha=1.0):
    ctx.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL,
                         cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size)
    extents = ctx.text_extents(string)
    if align == "middle":
        x -= extents[2] / 2 + extents[0]
    elif align == "end":
        x -= extents[2] + extents[0]
    ctx.set_source_rgba(*rgb(colour), alpha)
    ctx.move_to(x, y)
    ctx.show_text(string)


def arrow(ctx, x1, y1, x2, y2, colour, width=5, alpha=1.0):
    line(ctx, x1, y1, x2 - math.copysign(10, x2 - x1), y2, colour, width, alpha=alpha)
    d = math.copysign(1, x2 - x1)
    ctx.new_path()
    ctx.set_source_rgba(*rgb(colour), alpha)
    ctx.move_to(x2, y2)
    ctx.line_to(x2 - d * 18, y2 - 11)
    ctx.line_to(x2 - d * 18, y2 + 11)
    ctx.close_path()
    ctx.fill()


def caption_bar(ctx, string, alpha=1.0, y=392):
    text(ctx, W / 2, y, string, 19, BLUE, bold=True, alpha=alpha)


def electrodes(ctx, left_x=64, right_x=736, y=60):
    # The negative electrode is on the left and the positive on the right, as in the
    # site's electrolysis figures (docs/diagram-standard.md, section 11).
    circle(ctx, left_x, y, 24, "#1d2535", "#1d2535")
    line(ctx, left_x - 11, y, left_x + 11, y, "#ffffff", 5)
    circle(ctx, right_x, y, 24, "#b23a3a", "#b23a3a")
    line(ctx, right_x - 11, y, right_x + 11, y, INK, 5)
    line(ctx, right_x, y - 11, right_x, y + 11, INK, 5)


def plates(ctx, top, bottom, left_x=112, right_x=688):
    line(ctx, left_x, top, left_x, bottom, "#1d2535", 8)
    line(ctx, right_x, top, right_x, bottom, "#b23a3a", 8)


def ion(ctx, x, y, positive, alpha=1.0):
    if positive:
        circle(ctx, x, y, 17, POS_FILL, RUST, 2, alpha)
        line(ctx, x - 7, y, x + 7, y, INK, 2.6, alpha=alpha)
        line(ctx, x, y - 7, x, y + 7, INK, 2.6, alpha=alpha)
    else:
        circle(ctx, x, y, 22, NEG_FILL, BLUE, 2, alpha)
        line(ctx, x - 8, y, x + 8, y, INK, 2.6, alpha=alpha)


def ion_legend(ctx, y=430):
    circle(ctx, 250, y - 5, 12, POS_FILL, RUST)
    line(ctx, 245, y - 5, 255, y - 5, INK, 2); line(ctx, 250, y - 10, 250, y, INK, 2)
    text(ctx, 272, y, "positive ion", 16, align="start")
    circle(ctx, 462, y - 5, 14, NEG_FILL, BLUE)
    line(ctx, 456, y - 5, 468, y - 5, INK, 2)
    text(ctx, 486, y, "negative ion", 16, align="start")


def smooth(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- solid salt
def solid_frame(i, n):
    surface, ctx = new_surface()
    t = i / n
    electrodes(ctx)
    text(ctx, W / 2, 36, "Solid salt", 24, INK, bold=True)
    text(ctx, W / 2, 60, "potential difference applied", 16, INK)
    plates(ctx, 100, 360)
    cols, rows, gap = 9, 4, 58
    x0 = W / 2 - gap * (cols - 1) / 2
    y0 = 230 - gap * (rows - 1) / 2
    rng = random.Random(7)
    # crystal outline
    ctx.new_path()
    ctx.rectangle(x0 - 40, y0 - 40, gap * (cols - 1) + 80, gap * (rows - 1) + 80)
    ctx.set_source_rgba(*rgb("#f7f1e6"), 1)
    ctx.fill_preserve()
    ctx.set_source_rgba(*rgb("#b9a98a"), 1)
    ctx.set_line_width(2)
    ctx.stroke()
    for r in range(rows):
        for c in range(cols):
            fx, fy = rng.randint(18, 30), rng.randint(18, 30)
            px, py = rng.random() * 6.28, rng.random() * 6.28
            amp = 4.5
            x = x0 + c * gap + amp * math.sin(2 * math.pi * fx * t + px)
            y = y0 + r * gap + amp * math.sin(2 * math.pi * fy * t + py)
            ion(ctx, x, y, (r + c) % 2 == 0)
    caption_bar(ctx, "Ions vibrate about fixed positions and cannot flow: no current")
    ion_legend(ctx)
    return surface


# --------------------------------------------------------------- molten salt
def molten_setup():
    # Each ion travels the full width of the liquid once per loop, so every ion is back
    # where it started. Lanes keep oppositely moving ions apart; five lanes, positive
    # ions in three and negative ions in two, give about equal numbers of each.
    rng = random.Random(11)
    lanes = [140, 192, 244, 296, 348]
    ions = []
    for k, y in enumerate(lanes):
        positive = k % 2 == 0
        count = 5 if positive else 7
        offset = rng.random()
        for j in range(count):
            ions.append({
                "positive": positive,
                "lane": y + rng.uniform(-2, 2),
                "base": (j + offset + rng.uniform(-0.1, 0.1)) / count,
                "fx": rng.randint(20, 40), "fy": rng.randint(20, 40),
                "px": rng.random() * 6.28, "py": rng.random() * 6.28,
            })
    return ions


MOLTEN = molten_setup()


def molten_frame(i, n):
    surface, ctx = new_surface()
    t = i / n
    electrodes(ctx)
    text(ctx, W / 2, 36, "Molten salt", 24, INK, bold=True)
    text(ctx, W / 2, 60, "potential difference applied", 16, INK)
    plates(ctx, 100, 380)
    left, right = 132, 668
    span = right - left
    ctx.new_path()
    ctx.rectangle(left - 8, 104, span + 16, 272)
    ctx.set_source_rgba(*rgb("#fbeede"), 1)
    ctx.fill()
    for p in MOLTEN:
        direction = -1 if p["positive"] else 1
        u = (p["base"] + direction * t) % 1.0
        x = left + u * span + 12 * math.sin(2 * math.pi * p["fx"] * t + p["px"])
        y = p["lane"] + 6 * math.sin(2 * math.pi * p["fy"] * t + p["py"])
        edge = min(u, 1 - u) * span
        alpha = smooth(edge / 30)
        ion(ctx, x, y, p["positive"], alpha)
    text(ctx, 150, 94, "positive ions", 16, RUST, align="start")
    arrow(ctx, 340, 90, 270, 90, RUST, 5)
    text(ctx, 650, 94, "negative ions", 16, BLUE, align="end")
    arrow(ctx, 460, 90, 530, 90, BLUE, 5)
    caption_bar(ctx, "Ions move freely, with a net flow to the opposite electrode: a current", y=402)
    ion_legend(ctx, 438)
    return surface


# ------------------------------------------------------------------- ice melts
R = 90.0
CENTRES = [(-R * math.sqrt(3) / 2, 0.0), (R * math.sqrt(3) / 2, 0.0)]


def ice_lattice():
    seen, points = {}, []
    for cx, cy in CENTRES:
        for angle in (-90, -30, 30, 90, 150, 210):
            x = cx + R * math.cos(math.radians(angle))
            y = cy + R * math.sin(math.radians(angle))
            key = (round(x), round(y))
            if key not in seen:
                seen[key] = len(points)
                points.append({"x": x, "y": y, "angle": angle})
    return points


LATTICE = ice_lattice()
N_MOL = len(LATTICE)
CX, CY = W / 2, 215


SIM = None


def simulate():
    # A small hard-disk liquid, started from the ice positions. Molecules bounce off one
    # another and the walls, so they really do move past one another and never overlap.
    # Frames are stored at the video frame rate.
    rng = random.Random(5)
    dt, sub = 1 / FPS, 8
    pos = [[p["x"], p["y"]] for p in LATTICE]
    vel = []
    for _ in range(N_MOL):
        a = rng.random() * 6.28
        speed = rng.uniform(45, 75)
        vel.append([speed * math.cos(a), speed * math.sin(a)])
    ang = [float(p["angle"]) for p in LATTICE]
    spin = [rng.choice([-1, 1]) * rng.uniform(25, 55) for _ in range(N_MOL)]
    radius, box_x, box_y = 32.0, 262.0, 92.0
    frames = []
    for step in range(DURATION * FPS + 1):
        frames.append(([tuple(p) for p in pos], list(ang)))
        # Nothing moves until the ice starts to melt; the molecules then speed up.
        sec = step / FPS
        ramp = 0.0 if sec < 11 else smooth((sec - 11) / 6)
        for _ in range(sub):
            h = dt / sub * ramp
            for m in range(N_MOL):
                pos[m][0] += vel[m][0] * h
                pos[m][1] += vel[m][1] * h
                ang[m] += spin[m] * h
                if abs(pos[m][0]) > box_x:
                    pos[m][0] = math.copysign(box_x, pos[m][0]); vel[m][0] *= -1
                if abs(pos[m][1]) > box_y:
                    pos[m][1] = math.copysign(box_y, pos[m][1]); vel[m][1] *= -1
            for a in range(N_MOL):
                for b in range(a + 1, N_MOL):
                    dx, dy = pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]
                    d = math.hypot(dx, dy)
                    if 0 < d < 2 * radius:
                        nx, ny = dx / d, dy / d
                        rel = (vel[b][0] - vel[a][0]) * nx + (vel[b][1] - vel[a][1]) * ny
                        if rel < 0:
                            vel[a][0] += rel * nx; vel[a][1] += rel * ny
                            vel[b][0] -= rel * nx; vel[b][1] -= rel * ny
                        push = (2 * radius - d) / 2
                        pos[a][0] -= nx * push; pos[a][1] -= ny * push
                        pos[b][0] += nx * push; pos[b][1] += ny * push
    return frames


def molecule(ctx, x, y, angle):
    hs = []
    for sign in (-1, 1):
        a = math.radians(angle + sign * 52)
        hs.append((x + 37 * math.cos(a), y + 37 * math.sin(a)))
    for hx, hy in hs:
        line(ctx, x, y, hx, hy, BLUE, 4.5)
    circle(ctx, x, y, 17, "#e3a48e", RUST, 2.5)
    for hx, hy in hs:
        circle(ctx, hx, hy, 9, "#ffffff", BLUE, 2.5)


# phases (seconds): ice 0-7, heated 7-11, melts 11-17, liquid 17-23, cools 23-28
PHASES = [(0, 7), (7, 11), (11, 17), (17, 23), (23, 28)]
DURATION = 28


def wrap(a):
    return (a + 180) % 360 - 180


def liquid_share(sec):
    # 0 = ice, 1 = liquid: used to thin out the attractions between molecules
    if sec < 11:
        return 0.0
    if sec < 17:
        return smooth((sec - 11) / 6)
    if sec < 23:
        return 1.0
    return 1 - smooth((sec - 23) / 5)


def ice_positions(i):
    global SIM
    if SIM is None:
        SIM = simulate()
    sec = i / FPS
    s = 1.0 if sec < 23 else 1 - smooth((sec - 23) / 5)
    ramp = 0.0 if sec < 11 else smooth((sec - 11) / 6)
    # vibration grows as it is heated and eases back as it cools
    if sec < 7:
        heat = 0.0
    elif sec < 11:
        heat = smooth((sec - 7) / 4)
    elif sec < 23:
        heat = 1.0
    else:
        heat = 1 - smooth((sec - 23) / 5)
    sim_pos, sim_ang = SIM[i]
    # On cooling, send each molecule to the lattice site nearest to where it is.
    if sec >= 23:
        sim_pos23 = SIM[23 * FPS][0]
        cost = [[math.hypot(sim_pos23[m][0] - LATTICE[k]["x"], sim_pos23[m][1] - LATTICE[k]["y"]) for k in range(N_MOL)] for m in range(N_MOL)]
        rows, cols = linear_sum_assignment(cost)
        target = {int(r): int(c) for r, c in zip(rows, cols)}
    else:
        target = {m: m for m in range(N_MOL)}
    u = i / (DURATION * FPS)
    pts = []
    for m in range(N_MOL):
        site = LATTICE[target[m]]
        rng = random.Random(100 + m)
        fx, fy = rng.randint(44, 66), rng.randint(44, 66)
        px, py = rng.random() * 6.28, rng.random() * 6.28
        amp = 3.0 + 6.0 * heat
        vx = amp * math.sin(2 * math.pi * fx * u + px)
        vy = amp * math.sin(2 * math.pi * fy * u + py)
        sx = sim_pos[m][0] + vx * (1 - ramp)
        sy = sim_pos[m][1] + vy * (1 - ramp)
        x = (1 - s) * (site["x"] + vx) + s * sx
        y = (1 - s) * (site["y"] + vy) + s * sy
        angle = site["angle"] + s * wrap(sim_ang[m] - site["angle"])
        pts.append((CX + x, CY + y, angle))
    return pts, s


def ice_frame(i, n):
    surface, ctx = new_surface()
    sec = i / FPS
    pts, s = ice_positions(i)
    # state heading
    if sec < 11:
        heading = "Ice"
    elif sec < 17:
        heading = "Ice melting"
    elif sec < 23:
        heading = "Liquid water"
    else:
        heading = "Water freezing"
    text(ctx, W / 2, 42, heading, 24, INK, bold=True)
    # Attractions between molecules: drawn when two molecules are close. In the ice every
    # molecule has three neighbours; in the liquid only a few pairs are close enough.
    liq = liquid_share(sec)
    full = R * (1.25 - 0.47 * liq)
    fade = R * (0.15 - 0.05 * liq)
    for a in range(N_MOL):
        for b in range(a + 1, N_MOL):
            d = math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1])
            if d < full + fade:
                strength = 1.0 if d <= full else (full + fade - d) / fade
                ux, uy = (pts[b][0] - pts[a][0]) / d, (pts[b][1] - pts[a][1]) / d
                line(ctx, pts[a][0] + ux * 24, pts[a][1] + uy * 24,
                     pts[b][0] - ux * 24, pts[b][1] - uy * 24, VIOLET, 3, [7, 6], alpha=strength)
    for x, y, angle in pts:
        molecule(ctx, x, y, angle)
    # heating / cooling arrow
    if 7 <= sec < 17:
        a = smooth((sec - 7) / 1.5) * (1 - smooth((sec - 16) / 1.0))
        arrow(ctx, 70, 215, 140, 215, RUST, 6, alpha=a)
        text(ctx, 105, 250, "energy", 16, RUST, alpha=a)
        text(ctx, 105, 270, "transferred in", 16, RUST, alpha=a)
    if 23 <= sec < 28:
        a = smooth((sec - 23) / 1.5) * (1 - smooth((sec - 27) / 1.0))
        arrow(ctx, 140, 215, 70, 215, BLUE, 6, alpha=a)
        text(ctx, 105, 250, "energy", 16, BLUE, alpha=a)
        text(ctx, 105, 270, "transferred out", 16, BLUE, alpha=a)
    # captions
    if sec < 7:
        message = "Ice: molecules vibrate in fixed positions, held by attractions"
    elif sec < 11:
        message = "Heated: the molecules vibrate more"
    elif sec < 17:
        message = "Melting: some attractions are overcome"
    elif sec < 23:
        message = "Liquid: molecules move past one another. Each is still H\u2082O"
    else:
        message = "Cooled: attractions hold the molecules in the pattern again"
    caption_bar(ctx, message)
    # legend
    line(ctx, 96, 424, 138, 424, BLUE, 5)
    text(ctx, 148, 430, "bond within a molecule (stays)", 17, align="start")
    line(ctx, 440, 424, 482, 424, VIOLET, 3, [7, 6])
    text(ctx, 492, 430, "attraction between molecules", 17, align="start")
    return surface


ANIMATIONS = {
    "ionic-solid": (solid_frame, 12 * FPS, 0),
    "ionic-molten": (molten_frame, 20 * FPS, 0),
    "ice-melting": (ice_frame, DURATION * FPS, 3 * FPS),
}


def render(name):
    frame_fn, count, poster_index = ANIMATIONS[name]
    with tempfile.TemporaryDirectory() as folder:
        for i in range(count):
            frame_fn(i, count).write_to_png(os.path.join(folder, "f%04d.png" % i))
        out = os.path.join(OUT, name + ".mp4")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", os.path.join(folder, "f%04d.png"),
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p",
                        "-movflags", "+faststart", out], check=True)
        frame_fn(poster_index, count).write_to_png(os.path.join(OUT, name + "-poster.png"))
    print(name, os.path.getsize(out) // 1024, "KB")


if __name__ == "__main__":
    for chosen in (sys.argv[1:] or list(ANIMATIONS)):
        render(chosen)
