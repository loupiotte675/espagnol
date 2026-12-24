"""Enregistre des phrases avec Kokoro (lancé par outils/voix.mjs, une fois par processus).
   python voix.py <dossier du modèle> <travail.json>
travail.json : [{ "voix": "ef_dora", "texte": "…", "vitesse": 0.95, "sons": [["motif", "remplacement"]], "sortie": "….opus" }]"""
import json, re, subprocess, sys
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

HZ, VOLUME, CRETE = 24000, 10 ** (-20 / 20), 10 ** (-1.5 / 20)

def bornes(a):
    """Le début et la fin de la voix (trames de 5 ms). Un petit bruit isolé, loin de la voix (souffle, clic du modèle), est laissé de côté."""
    n = HZ // 200
    e = np.sqrt(np.mean(a[: len(a) // n * n].reshape(-1, n) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(e / e.max())
    voix = np.flatnonzero(db > -31)
    d, f = voix[0], voix[-1]
    while d > 0 and db[d - 1] > -46: d -= 1
    while f < len(db) - 1 and db[f + 1] > -48: f += 1
    return max(d, voix[0] - 16) * n, (f + 1) * n, e

def preparer(a):
    d, f, e = bornes(a)
    a = a[max(0, d - HZ // 100): f + HZ // 25].astype(np.float32)  # 10 ms avant, 40 ms après : ni blanc, ni fin coupée
    voix = e[e > e.max() * 0.1]
    a = a * (VOLUME / np.sqrt(np.mean(voix ** 2)))                  # même volume pour toutes les phrases
    haut = np.abs(a) > CRETE * 0.7                                  # les pointes sont arrondies, jamais écrêtées
    a[haut] = np.sign(a[haut]) * (CRETE * 0.7 + CRETE * 0.3 * np.tanh((np.abs(a[haut]) - CRETE * 0.7) / (CRETE * 0.3)))
    m = HZ // 200
    a[:m] *= np.linspace(0, 1, m); a[-m * 4:] *= np.linspace(1, 0, m * 4)
    return a

def style(k, voix):
    """Une voix, ou un mélange : « ef_dora:0.5+if_sara:0.5 »."""
    parts = [x.split(":") for x in voix.split("+")]
    return k.get_voice_style(voix) if len(parts) == 1 else sum(k.get_voice_style(v) * float(n) for v, n in parts).astype(np.float32)

def principal(modele, fichier):
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1
    k = Kokoro.from_session(ort.InferenceSession(f"{modele}/kokoro-v1.0.onnx", o, providers=["CPUExecutionProvider"]), f"{modele}/voices-v1.0.bin")
    for x in json.load(open(fichier, encoding="utf-8")):
        langue = "es"  # espagnol d'Espagne, quelle que soit la voix
        p = k.tokenizer.phonemize(x["texte"], langue)
        for motif, mieux in x["sons"]:
            p = re.sub(motif, mieux, p)
        a, _ = k.create(p, voice=style(k, x["voix"]), speed=x["vitesse"], lang=langue, is_phonemes=True, trim=False)
        a = preparer(np.asarray(a).reshape(-1))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(HZ), "-ac", "1", "-i", "-", "-c:a", "libopus", "-b:a", "24k", "-vbr", "on",
                        "-application", "voip", "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact", "-f", "ogg", x["sortie"]], input=a.tobytes(), check=True)
        print(x["sortie"], flush=True)

principal(*sys.argv[1:3])
