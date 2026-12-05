# تسميع — live engine (experimental)

Same app as `../recite/` (now with Juz 29 + Juz 30 + Al-Fatiha), with a different live engine:

- **Live (while reciting):** [Abdou/quran-asr-small](https://huggingface.co/Abdou/quran-asr-small) (MIT), a Conformer-CTC model that outputs bare mushaf letters. It runs on the newest audio (with ~1.5 s of confirmed speech as context) several times a second; heard words are matched letter-for-letter to the expected words.
- **At pauses / mistakes:** Quran-tuned Whisper base (tarteel-ai, Apache-2.0), unchanged.
- **Device speech recogniser:** unchanged (extra confirmation).

`?ctx=` and `?stab=` tune the context (s) and the stability wait (s). `?debug` shows timings.
