#!/usr/bin/env python3
"""Render public/assets/animations/collision-energy.mp4 and its poster.

Two collisions in one loop: slow particles with too little energy bounce apart;
faster particles react and are joined by a bond.
Motion blur comes from each particle's speed. Needs cairocffi, numpy and ffmpeg.
"""
import math, os, subprocess, tempfile
import cairocffi as cairo
import numpy as np

W, H, FPS, FRAMES, SUB = 640, 650, 24, 132, 21
# Frames of movement blurred into one, for the top and bottom rows: a light blur on
# the slow pair, a somewhat stronger one on the fast pair.
SHUTTER_SLOW, SHUTTER_FAST, SPLIT = 2.5, 1.3, 320
R = 34
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "assets", "animations")
BLUE, ORANGE, INK = (0.184, 0.427, 0.690), (0.706, 0.329, 0.039), (0, 0, 0)


def ball(ctx, x, y, colour, alpha):
    ctx.new_path(); ctx.arc(x, y, R, 0, 2 * math.pi)
    ctx.set_source_rgba(*colour, alpha); ctx.fill_preserve()
    ctx.set_source_rgba(0.2, 0.2, 0.2, alpha); ctx.set_line_width(2.5); ctx.stroke()


def bond(ctx, x1, x2, y, alpha):
    ctx.new_path(); ctx.move_to(x1, y); ctx.line_to(x2, y)
    ctx.set_source_rgba(0.17, 0.2, 0.22, alpha); ctx.set_line_width(13); ctx.stroke()


def text(ctx, x, y, string, alpha=1.0):
    ctx.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(34)
    ext = ctx.text_extents(string)
    ctx.move_to(x - ext[2] / 2 - ext[0], y)
    ctx.set_source_rgba(*INK, alpha); ctx.show_text(string)


def mix(a, b, t):
    return a + (b - a) * max(0.0, min(1.0, t))


def shake(t, phase):
    # A slight tremble; the speed of approach is the main message.
    a = 2 * math.pi * t
    return 2.5 * math.sin(a * 41 + phase), 2.5 * math.sin(a * 29 + 3 * phase)


def scene(ctx, t):
    """Draw the moving particles at time t, from 0 to 1 through the loop."""
    fade = 1.0 if t < 0.92 else max(0.0, 1 - (t - 0.92) / 0.03)
    if t >= 0.96:
        fade, t_move = (t - 0.96) / 0.04, 0.0
    else:
        t_move = t
    touch = R + 1
    # Too little energy: slow approach, gentle bounce.
    hit = 0.46
    if t_move < hit:
        d = mix(200, touch, t_move / hit)
    else:
        d = mix(touch, 150, (t_move - hit) / 0.36)
    y = 140
    ball(ctx, 320 - d, y, BLUE, fade); ball(ctx, 320 + d, y, ORANGE, fade)
    # Enough energy: fast approach while vibrating, then a bonded product.
    hit, y = 0.15, 506
    bx, by = shake(t, 0.4); ox, oy = shake(t, 2.3)
    if t_move < hit:
        d = mix(270, touch, t_move / hit)
        ball(ctx, 320 - d + bx, y + by, BLUE, fade); ball(ctx, 320 + d + ox, y + oy, ORANGE, fade)
    else:
        half = mix(touch, 56, (t_move - hit) / 0.05)
        sx, sy = bx * 0.3, by * 0.3
        bond(ctx, 320 - half + sx, 320 + half + sx, y + sy, fade)
        ball(ctx, 320 - half + sx, y + sy, BLUE, fade); ball(ctx, 320 + half + sx, y + sy, ORANGE, fade)
        flash = 1 - (t_move - hit) / 0.07
        if 0 < flash <= 1:
            for k in range(8):
                a = k * math.pi / 4 + math.pi / 8
                r1, r2 = 48 + 26 * (1 - flash), 66 + 40 * (1 - flash)
                ctx.new_path(); ctx.move_to(320 + r1 * math.cos(a), y + r1 * math.sin(a))
                ctx.line_to(320 + r2 * math.cos(a), y + r2 * math.sin(a))
                ctx.set_source_rgba(0.85, 0.55, 0.05, flash * fade); ctx.set_line_width(6); ctx.stroke()


def frame(i):
    """Average several instants inside one frame, which gives true motion blur."""
    def blurred(shutter):
        total = np.zeros((H, W, 4), np.float32)
        for k in range(SUB):
            surface = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
            ctx = cairo.Context(surface)
            ctx.set_source_rgb(1, 1, 1); ctx.paint()
            scene(ctx, max(0.0, i + shutter * (k / (SUB - 1) - 0.5)) / FRAMES)
            surface.flush()
            total += np.frombuffer(surface.get_data(), np.uint8).reshape(H, W, 4)
        return (total / SUB + 0.5).astype(np.uint8)

    image = blurred(SHUTTER_SLOW)
    image[SPLIT:] = blurred(SHUTTER_FAST)[SPLIT:]
    pixels = bytearray(image.tobytes())
    out = cairo.ImageSurface.create_for_data(pixels, cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(out)
    t = i / FRAMES
    text(ctx, 320, 52, "too little energy")
    text(ctx, 320, 420, "enough energy")
    ctx.new_path(); ctx.move_to(40, 320); ctx.line_to(600, 320)
    ctx.set_source_rgb(0.77, 0.81, 0.84); ctx.set_line_width(2); ctx.stroke()
    end = max(0.0, 1 - (t - 0.92) / 0.03) if t > 0.92 else 1.0
    if t > 0.52:
        text(ctx, 320, 222, "bounce apart", min(1.0, (t - 0.52) / 0.05) * end)
    if t > 0.21:
        text(ctx, 320, 596, "react", min(1.0, (t - 0.21) / 0.05) * end)
    return out


def main():
    with tempfile.TemporaryDirectory() as folder:
        for i in range(FRAMES):
            frame(i).write_to_png(os.path.join(folder, "f%04d.png" % i))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-framerate", str(FPS), "-i", os.path.join(folder, "f%04d.png"),
                        "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p",
                        "-movflags", "+faststart", os.path.join(OUT, "collision-energy.mp4")], check=True)
    frame(int(FRAMES * 0.7)).write_to_png(os.path.join(OUT, "collision-energy-poster.png"))


if __name__ == "__main__":
    main()
