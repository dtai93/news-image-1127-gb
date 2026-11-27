"""Pack the screenshot into the bounty PNG."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
raw = Image.open(ROOT / "build" / "raw.png").convert("RGB")
if raw.size != (1024, 1024):
    raise SystemExit(f"raw.png is {raw.size}, need 1024x1024")
q = raw.quantize(colors=256, method=2, dither=Image.Dither.NONE)
out = ROOT / "entry.png"
q.save(out, optimize=True)
raw.resize((300, 300), Image.Resampling.LANCZOS).save(ROOT / "build" / "at300.png")
data = out.read_bytes()
if len(data) >= 1_000_000:
    raise SystemExit(f"entry.png is {len(data)} bytes")
print(f"entry.png {len(data)} bytes {raw.size[0]}x{raw.size[1]} mode={q.mode}")
