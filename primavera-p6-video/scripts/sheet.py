import sys, glob
from PIL import Image, ImageDraw
fs = sorted(glob.glob(sys.argv[1] + "/*.jpeg"))
for k in range(0, len(fs), 6):
    g = fs[k:k + 6]; s = Image.new("RGB", (1920, 540 * ((len(g) + 1) // 2)))
    for i, f in enumerate(g):
        s.paste(Image.open(f).resize((960, 540)), ((i % 2) * 960, (i // 2) * 540))
        ImageDraw.Draw(s).text(((i % 2) * 960 + 4, (i // 2) * 540 + 2), f.split("-")[-1], fill="yellow")
    s.save(f"{sys.argv[1]}/sheet{k // 6}.png")
print(len(fs), "frames")
