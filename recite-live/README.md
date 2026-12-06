# تسميع — live engine (experimental)

Same app as `../recite/`, but with one engine and no Whisper:

- **Engine:** [Abdou/quran-asr-small](https://huggingface.co/Abdou/quran-asr-small) (MIT), a Conformer-CTC model that outputs bare mushaf letters (rasm). It runs on the newest audio (with ~1.5 s of confirmed speech as context) several times a second; heard words are matched letter-for-letter to the expected words.
- **Mistakes:** decided by the same model — at a pause, any complete heard word that isn't the expected one (ignoring basmala, isti'adha and repeats of the words just before) marks the expected word red; while reciting, two such words in a row do.
- **Device speech recogniser:** kept as extra confirmation.
- **Content:** Al-Fatiha, Juz 29 (Tabarak) and Juz 30 (Amma), King Fahd QCF v2 page fonts.

`?ctx=` and `?stab=` tune the context (s) and the stability wait (s). `?debug` shows timings.


## Full Quran
All 114 surahs / 30 ajzaa. Home screen: choose a juz, then a surah. QCF v2 page fonts load per page on demand (fonts/qcf/p1..p604).
