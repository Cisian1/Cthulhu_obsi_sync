# Pościg — Zew Cthulhu 7ed (plugin Obsidiana)

## Instalacja (ręczna, bez community store)

1. W swoim vault Obsidiana wejdź do folderu `.obsidian/plugins/` (jeśli go nie widzisz, włącz pokazywanie ukrytych plików).
2. Skopiuj tam cały folder `poscig-coc7e` (z plikami `main.js`, `manifest.json`, `styles.css`) — czyli powinna powstać ścieżka `.obsidian/plugins/poscig-coc7e/`.
3. W Obsidianie: Ustawienia → Wtyczki społeczności → wyłącz „Tryb bezpieczny” (jeśli aktywny) → odśwież listę wtyczek → włącz „Pościg - Zew Cthulhu 7ed”.
4. Otwórz narzędzie ikoną stopy na pasku bocznym (ribbon) albo z palety poleceń (Ctrl/Cmd+P) → „Otwórz narzędzie pościgu (CoC7e)”.

Stan pościgu (uczestnicy, tor, pula zagrożeń) zapisuje się automatycznie w pliku `data.json` w folderze wtyczki, więc przetrwa zamknięcie Obsidiana.

## Rozwijanie / modyfikacja kodu

Źródła (`main.ts`) są w osobnym archiwum `poscig-coc7e-source.zip`. Żeby zbudować własną wersję:

```bash
npm install
npm run build
```

Wygeneruje to nowy `main.js` z Twoimi zmianami — wystarczy go podmienić w folderze wtyczki w vault.
