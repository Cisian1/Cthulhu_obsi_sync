> [!note|tracker] Kalendarz i zegar gry
> **Data:** `VIEW[{Invisible/Tracker gry#data_gry}][text]` (`VIEW[{Invisible/Tracker gry#dzien_tyg}][text]`)
> `BUTTON[dzien-minus]` `BUTTON[dzien-plus]`
>
> **Godzina:** `VIEW[{Invisible/Tracker gry#czas_gry}][text]`
> `BUTTON[czas-minus]` `BUTTON[czas-plus]`

| Gracz                       | HP                                                                                                                                                      | Poczytalność                                                                                                                                                                | ZR                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [[Stan - status\|Stan]]     | `INPUT[number:Gropper sesja/Krzyź (Stan Jones Jr.)/Stan - status#hp]` / `VIEW[{Gropper sesja/Krzyź (Stan Jones Jr.)/Stan - status#hp_max}][text]`       | `INPUT[number:Gropper sesja/Krzyź (Stan Jones Jr.)/Stan - status#poczytalnosc]` / `VIEW[{Gropper sesja/Krzyź (Stan Jones Jr.)/Stan - status#poczytalnosc_max}][text]`       | `VIEW[{Gropper sesja/Krzyź (Stan Jones Jr.)/Stan - status#opis}][text]`    |
| [[Melvin - Status\|Melvin]] | `INPUT[number:Gropper sesja/Mieszko (Melvin Moose)/Melvin - Status#hp]` / `VIEW[{Gropper sesja/Mieszko (Melvin Moose)/Melvin - Status#hp_max}][text]`   | `INPUT[number:Gropper sesja/Mieszko (Melvin Moose)/Melvin - Status#poczytalnosc]` / `VIEW[{Gropper sesja/Mieszko (Melvin Moose)/Melvin - Status#poczytalnosc_max}][text]`   | `VIEW[{Gropper sesja/Mieszko (Melvin Moose)/Melvin - Status#opis}][text]`  |
| [[Graham - Status\|Graham]] | `INPUT[number:Gropper sesja/Patryk (Graham)/Graham - Status#hp]` / `VIEW[{Gropper sesja/Patryk (Graham)/Graham - Status#hp_max}][text]`                 | `INPUT[number:Gropper sesja/Patryk (Graham)/Graham - Status#poczytalnosc]` / `VIEW[{Gropper sesja/Patryk (Graham)/Graham - Status#poczytalnosc_max}][text]`                 | `VIEW[{Gropper sesja/Patryk (Graham)/Graham - Status#opis}][text]`         |
| [[Pyotr - Status\|Pyotr]]   | `INPUT[number:Gropper sesja/Piotr (Pyotr Godzinsky )/Pyotr - Status#hp]` / `VIEW[{Gropper sesja/Piotr (Pyotr Godzinsky )/Pyotr - Status#hp_max}][text]` | `INPUT[number:Gropper sesja/Piotr (Pyotr Godzinsky )/Pyotr - Status#poczytalnosc]` / `VIEW[{Gropper sesja/Piotr (Pyotr Godzinsky )/Pyotr - Status#poczytalnosc_max}][text]` | `VIEW[{Gropper sesja/Piotr (Pyotr Godzinsky )/Pyotr - Status#opis}][text]` |
| [[James - Status\|Wojtek]]   | `INPUT[number:Gropper sesja/James - Status#hp]` / `VIEW[{Gropper sesja/James - Status#hp_max}][text]`                                                   | `INPUT[number:Gropper sesja/James - Status#poczytalnosc]` / `VIEW[{Gropper sesja/James - Status#poczytalnosc_max}][text]`                                                   | `VIEW[{Gropper sesja/James - Status#opis}][text]`                         |




```meta-bind-button
label: "◀"
hidden: true
id: dzien-minus
style: default
actions:
  - type: inlineJS
    code: |
      const f = app.vault.getAbstractFileByPath("Invisible/Tracker gry.md");
      await app.fileManager.processFrontMatter(f, fm => {
        const m = ["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
        const t = ["niedziela","poniedziałek","wtorek","środa","czwartek","piątek","sobota"];
        const p = String(fm.data_gry).split(" ");
        const d = new Date(Date.UTC(+p[2], m.indexOf(p[1]), +p[0]));
        d.setUTCDate(d.getUTCDate() - 1);
        fm.data_gry = d.getUTCDate() + " " + m[d.getUTCMonth()] + " " + d.getUTCFullYear();
        fm.dzien_tyg = t[d.getUTCDay()];
      });
```

```meta-bind-button
label: "▶"
hidden: true
id: dzien-plus
style: default
actions:
  - type: inlineJS
    code: |
      const f = app.vault.getAbstractFileByPath("Invisible/Tracker gry.md");
      await app.fileManager.processFrontMatter(f, fm => {
        const m = ["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
        const t = ["niedziela","poniedziałek","wtorek","środa","czwartek","piątek","sobota"];
        const p = String(fm.data_gry).split(" ");
        const d = new Date(Date.UTC(+p[2], m.indexOf(p[1]), +p[0]));
        d.setUTCDate(d.getUTCDate() + 1);
        fm.data_gry = d.getUTCDate() + " " + m[d.getUTCMonth()] + " " + d.getUTCFullYear();
        fm.dzien_tyg = t[d.getUTCDay()];
      });
```

```meta-bind-button
label: "◀"
hidden: true
id: czas-minus
style: default
actions:
  - type: inlineJS
    code: |
      const f = app.vault.getAbstractFileByPath("Invisible/Tracker gry.md");
      await app.fileManager.processFrontMatter(f, fm => {
        const [h, mi] = String(fm.czas_gry).split(":").map(Number);
        const s = ((h * 60 + mi - 15) % 1440 + 1440) % 1440;
        fm.czas_gry = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
      });
```

```meta-bind-button
label: "▶"
hidden: true
id: czas-plus
style: default
actions:
  - type: inlineJS
    code: |
      const f = app.vault.getAbstractFileByPath("Invisible/Tracker gry.md");
      await app.fileManager.processFrontMatter(f, fm => {
        const [h, mi] = String(fm.czas_gry).split(":").map(Number);
        const s = ((h * 60 + mi + 15) % 1440 + 1440) % 1440;
        fm.czas_gry = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
      });
```