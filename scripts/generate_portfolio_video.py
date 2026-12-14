"""Generate the original demo video used by the in-world screen."""

from __future__ import annotations

import math
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "media" / "portfolio-demo.mp4"
WIDTH, HEIGHT, FPS, DURATION = 960, 540, 30, 6
FONT = "C:/Windows/Fonts/arialbd.ttf"


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    writer = imageio_ffmpeg.write_frames(
        str(OUTPUT),
        (WIDTH, HEIGHT),
        fps=FPS,
        codec="libx264",
        quality=7,
        pix_fmt_in="rgb24",
        pix_fmt_out="yuv420p",
        macro_block_size=1,
    )
    writer.send(None)

    title_font = ImageFont.truetype(FONT, 58)
    subtitle_font = ImageFont.truetype(FONT, 30)
    small_font = ImageFont.truetype(FONT, 20)
    for frame in range(FPS * DURATION):
        time = frame / FPS
        image = Image.new("RGB", (WIDTH, HEIGHT), "#2a0f3a")
        pixels = image.load()
        for y in range(HEIGHT):
            for x in range(WIDTH):
                glow = int(30 + 22 * math.sin((x / WIDTH) * math.pi + time * 0.7))
                if x + y * 0.25 < WIDTH * 0.72:
                    pixels[x, y] = (42 + glow, 15, 72 + glow)
                else:
                    pixels[x, y] = (120 + glow, 19, 89 + glow)

        draw = ImageDraw.Draw(image)
        for index in range(24):
            height = 80 + 170 * (0.5 + 0.5 * math.sin(time * 3 + index * 0.62))
            x = 70 + index * 34
            color = "#2ed3c6" if index % 2 else "#ffd166"
            draw.rounded_rectangle((x, HEIGHT - 100 - height, x + 20, HEIGHT - 100), 8, fill=color)

        for index in range(5):
            radius = 9 + 4 * math.sin(time * 2 + index)
            angle = time * 0.55 + index * math.tau / 5
            x = WIDTH / 2 + math.cos(angle) * 285
            y = HEIGHT / 2 + math.sin(angle) * 190
            draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill="#ff77c8")

        draw.rounded_rectangle((130, 115, 830, 375), 35, fill=(58, 22, 80, 230), outline="#ff9ad0", width=4)
        draw.text((WIDTH / 2, 175), "PORTAFOLIO 444", font=title_font, fill="#ffd166", anchor="mm")
        draw.text((WIDTH / 2, 235), "Software · IA · Visión por computador", font=subtitle_font, fill="#ffffff", anchor="mm")
        draw.text((WIDTH / 2, 300), "Explora la isla / Explore the island", font=small_font, fill="#69f3df", anchor="mm")
        writer.send(image.tobytes())

    writer.close()
    print(f"Generated {OUTPUT} ({OUTPUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
