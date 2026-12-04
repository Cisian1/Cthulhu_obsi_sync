# Karta postaci — Zew Cthulhu 7ed (widżet w notatce)

W przeciwieństwie do pluginu „Pościg”, ten NIE otwiera osobnego okna/panelu.
Zamiast tego renderuje kartę bezpośrednio w treści notatki, wszędzie tam,
gdzie wstawisz blok kodu:

    ```coc7-karta
    { ...dane karty w JSON... }
    ```

Dzięki temu możesz mieć wiele kart w jednej notatce (np. wszystkich NPC-ów
sesji), każdą osadzoną obok opisu, tekstu fabuły itd. Dane karty są zapisywane
wprost w tekście notatki (w tym samym bloku kodu), więc karta wędruje razem
z notatką — nie trzeba żadnej osobnej bazy danych pluginu.

## Instalacja (ręczna, bez community store)

1. W vault: `.obsidian/plugins/karta-postaci-coc7e/` — wrzuć tam `main.js`,
   `manifest.json`, `styles.css`.
2. Ustawienia → Wtyczki społeczności → wyłącz „Tryb bezpieczny” jeśli trzeba →
   odśwież listę → włącz „Karta postaci - Zew Cthulhu 7ed”.

## Użycie

- Ustaw kursor w notatce w miejscu, gdzie ma się pojawić karta.
- Kliknij ikonę (postać) na pasku bocznym, albo z palety poleceń
  (Ctrl/Cmd+P) wybierz „Wstaw kartę postaci (CoC7e)”.
- Wstawi to gotowy, pusty szablon karty — od razu w **widoku odczytu**
  (Reading view) zamieni się on w interaktywny widżet z polami do edycji.
- Każda zmiana pola (po opuszczeniu go / zmianie) zapisuje się automatycznie
  z powrotem do bloku kodu w notatce.
- Chcesz drugą kartę w tej samej notatce? Po prostu wstaw kolejny blok
  (kolejnym użyciem komendy/ikony) w innym miejscu tekstu.

Uwaga: edycja pól działa w **widoku odczytu** notatki (nie w trybie
surowego markdownu / edycji źródła) — tam widżet renderuje się jako
interaktywna karta, tak jak np. wykresy czy tablice Kanban w innych
pluginach.

## Rozwijanie kodu źródłowego

Źródła w `poscig-coc7e... ` — a konkretnie tutaj: `main.ts`. Budowanie:

```bash
npm install
npm run build
```
