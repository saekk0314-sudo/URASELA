"""TikTok用のBGMと効果音を、その場で合成してWAVに書き出す（外部の音源を使わないので権利の問題がない）。
使い方: python3 tiktok-audio.py <出力.wav> <長さ秒> <カードの開始秒> <カードの長さ秒> <カードの数>
110BPMの4つ打ち・Am-F-C-Gのパッドとベース・切り替えの「シュッ」・キーワードの「キラン」・冒頭の「ドン」。
"""
import sys, wave
import numpy as np

SR = 44100
out, total, card_start, card_len, cards = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), int(sys.argv[5])
n = int(SR * total)
mix = np.zeros(n)
rng = np.random.default_rng(7)
t_all = np.arange(n) / SR

def add(sig, at, gain=1.0):
    i = int(at * SR)
    if i >= n: return
    j = min(n, i + len(sig))
    mix[i:j] += sig[: j - i] * gain

def env(length, attack=0.005, decay=0.2):
    t = np.arange(int(SR * length)) / SR
    a = np.clip(t / attack, 0, 1)
    return a * np.exp(-t / decay)

def kick():
    t = np.arange(int(SR * 0.35)) / SR
    f = 45 + 75 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)

def noise(length):
    return rng.standard_normal(int(SR * length))

def onepole_hp(x, a=0.85):
    y = np.zeros_like(x); prev_x = 0; prev_y = 0
    for k in range(len(x)):
        prev_y = a * (prev_y + x[k] - prev_x); prev_x = x[k]; y[k] = prev_y
    return y

def onepole_lp(x, a=0.08):
    y = np.zeros_like(x); s = 0.0
    for k in range(len(x)):
        s += a * (x[k] - s); y[k] = s
    return y

def note(freq, length, wave_type="saw", attack=0.02, release=0.3):
    t = np.arange(int(SR * length)) / SR
    if wave_type == "saw":
        sig = sum(((t * freq * d) % 1.0) * 2 - 1 for d in (1.0, 1.004, 0.996)) / 3
    elif wave_type == "tri":
        sig = 2 * np.abs(2 * ((t * freq) % 1.0) - 1) - 1
    else:
        sig = np.sin(2 * np.pi * freq * t)
    e = np.clip(t / attack, 0, 1) * np.clip((length - t) / release, 0, 1)
    return sig * e

BPM = 110
beat = 60 / BPM
drop = card_start  # カードが始まる所からビートを入れる
# ドラム
hat = onepole_hp(noise(0.05)) * env(0.05, 0.001, 0.015)
clap = onepole_hp(noise(0.18), 0.7) * env(0.18, 0.002, 0.05)
k = kick()
b = drop
while b < total - 0.3:
    add(k, b, 0.9)
    add(hat, b + beat / 2, 0.25)
    idx = int(round((b - drop) / beat))
    if idx % 2 == 1:
        add(clap, b, 0.35)
    b += beat
# パッドとベース（Am-F-C-G）。イントロからパッドだけ鳴らす
chords = [(220.0, 261.63, 329.63), (174.61, 220.0, 261.63), (130.81, 164.81, 196.0), (196.0, 246.94, 293.66)]
bar = beat * 4
c = 0.0; ci = 0
while c < total:
    ch = chords[ci % 4]
    pad = sum(note(f, bar + 0.2, "saw", 0.3, 0.4) for f in ch) / 3
    add(onepole_lp(pad, 0.06), c, 0.22)
    if c >= drop - 0.01:
        for q in range(4):
            add(note(ch[0] / 2, beat * 0.9, "tri", 0.005, 0.1), c + q * beat, 0.28)
    c += bar; ci += 1
# 効果音
boom = np.sin(2 * np.pi * np.cumsum(60 + 40 * np.exp(-np.arange(int(SR * 0.8)) / SR * 6)) / SR) * env(0.8, 0.003, 0.35)
add(boom, 0.0, 0.9)
add(onepole_hp(noise(0.6), 0.6) * env(0.6, 0.002, 0.2), 0.0, 0.25)
add(boom, card_start - 0.8, 0.6)  # タイトル
for i in range(cards):
    s = card_start + i * card_len
    sweep_len = 0.32
    w = noise(sweep_len)
    w = onepole_lp(onepole_hp(w, 0.5), 0.25) * np.sin(np.linspace(0, np.pi, len(w))) ** 2
    add(w, s - 0.05, 0.5)
    t = np.arange(int(SR * 0.9)) / SR
    ding = (np.sin(2 * np.pi * 1318.5 * t) + 0.6 * np.sin(2 * np.pi * 1975.5 * t) + 0.3 * np.sin(2 * np.pi * 2637 * t)) * np.exp(-t * 5)
    add(ding, s + 0.32, 0.22)
# 最後のCTAに「キラン」
t = np.arange(int(SR * 1.4)) / SR
add((np.sin(2 * np.pi * 1046.5 * t) + np.sin(2 * np.pi * 1568 * t)) * np.exp(-t * 3), card_start + cards * card_len + 0.2, 0.25)
# マスター：フェードと音量
fade = np.ones(n); fi = int(SR * 0.05); fo = int(SR * 1.2)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.89
stereo = np.stack([mix, mix], axis=1)
with wave.open(out, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((stereo * 32767).astype(np.int16).tobytes())
print("audio:", out, round(total, 2), "s")
