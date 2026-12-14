"""Prepare a recording for the game: cut about 12 seconds, normalise loudness, add fades, encode MP3.

    python tools/prepare_audio.py SOURCE OUTPUT.mp3 [START_SECONDS]

SOURCE can be any audio file ffmpeg reads (MP3, Ogg, WAV, FLAC). START_SECONDS picks the clearest part
of the recording (default 0). Loudness is normalised in two passes (EBU R128, -20 LUFS, true peak -2 dB),
so every recording plays at the same perceived volume without any gain settings in the code.

Needs ffmpeg on PATH, or the Python package imageio-ffmpeg (pip install imageio-ffmpeg).
"""
import json
import shutil
import subprocess
import sys

LENGTH = 12
LOUDNORM = "loudnorm=I=-20:TP=-2:LRA=15"


def ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        sys.exit("ffmpeg not found: install ffmpeg or run: pip install imageio-ffmpeg")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    src, out = sys.argv[1], sys.argv[2]
    start = sys.argv[3] if len(sys.argv) > 3 else "0"
    ff = ffmpeg()
    cut = ["-ss", start, "-t", str(LENGTH), "-i", src]
    # pass 1: measure
    err = subprocess.run([ff, "-hide_banner", "-nostats", *cut, "-af", f"highpass=f=60,{LOUDNORM}:print_format=json",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(err[err.rindex("{"):err.rindex("}") + 1])
    # pass 2: apply, with a short fade in and a 0.8 s fade out
    af = (f"highpass=f=60,{LOUDNORM}:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
          f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,"
          "afade=t=in:d=0.05,areverse,afade=t=in:d=0.8,areverse")
    subprocess.run([ff, "-v", "error", "-y", *cut, "-af", af, "-ac", "1", "-ar", "44100",
                    "-c:a", "libmp3lame", "-b:a", "96k", out], check=True)
    print("Wrote", out)


main()
