import math
import struct
import wave
from pathlib import Path

base = Path(r"C:\Users\AMT\Downloads\Music_Player\songs")
base.mkdir(parents=True, exist_ok=True)

tracks = [
    ("song1.wav", 440, 2.5),
    ("song2.wav", 554, 2.8),
    ("song3.wav", 660, 2.2),
    ("song4.wav", 784, 2.6),
]

sample_rate = 44100

for name, freq, duration in tracks:
    path = base / name
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        total = int(sample_rate * duration)
        frames = []
        for i in range(total):
            sample = int(32767 * 0.35 * math.sin(2 * math.pi * freq * i / sample_rate))
            frames.append(struct.pack("<h", sample))
        wf.writeframes(b"".join(frames))
    print(f"created {name} size={path.stat().st_size}")
