# تسميع — Quran recitation checker (Al-Fatiha + Juz 30)

Follow-along recitation test. You recite, a Quran-tuned Whisper model running **inside your browser** transcribes you, and each word in the mushaf turns green when correct. On a wrong or skipped word it stops, marks the word red, and waits until you recite it correctly.

- Model: [tarteel-ai/whisper-base-ar-quran](https://huggingface.co/tarteel-ai/whisper-base-ar-quran) (Apache-2.0), converted to ONNX with a variable-length encoder; 4-bit files for WebGPU, 8-bit files for CPU.
- Script: KFGQPC Uthmanic Hafs font; text, page and line layout of the Madani mushaf from quran.com. Word spellings checked against the model's own transcription of a full Juz 30 recitation (Alafasy, everyayah.com).
- First visit downloads ~100 MB of model once; it is cached after that.
