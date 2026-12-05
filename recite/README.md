# تسميع — Quran recitation checker (Al-Fatiha + Juz 30)

Follow-along recitation test. You recite, a Quran-tuned Whisper model running **inside your browser** transcribes you, and each word in the mushaf turns green when correct. On a wrong or skipped word it stops, marks the word red, and waits until you recite it correctly.

- Models: [tarteel-ai/whisper-base-ar-quran](https://huggingface.co/tarteel-ai/whisper-base-ar-quran) (final checks) and [tarteel-ai/whisper-tiny-ar-quran](https://huggingface.co/tarteel-ai/whisper-tiny-ar-quran) (live checks), Apache-2.0; ONNX with variable-length encoders and alignment-head word timing. 4-bit files for WebGPU, 8-bit for CPU.
- Script: King Fahd Complex QCF v2 page fonts (Madani mushaf, via quran.com), shown as one continuous scroll; word spellings checked against the model's own transcription of a full Juz 30 recitation (Alafasy, everyayah.com).
- First visit downloads ~100 MB of model once; it is cached after that.
