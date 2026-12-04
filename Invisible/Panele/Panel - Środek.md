> [!tip|sesje] Notatki z sesji
> ```dataview
> TABLE WITHOUT ID
>   file.link AS "Sesja",
>   default(opis, "-") AS "Opis"
> FROM "Notatki z sesji"
> SORT file.name DESC
> ```
> `BUTTON[nowa-sesja]`


```meta-bind-button
label: "Nowa sesja"
hidden: true
id: nowa-sesja
style: primary
actions:
  - type: inlineJS
    code: |
      const dzis = window.moment().format("YYYY-MM-DD");
      const sciezka = "Notatki z sesji/" + dzis + ".md";
      let plik = app.vault.getAbstractFileByPath(sciezka);
      if (!plik) {
        const szablon = app.vault.getAbstractFileByPath("Assets/Templates/Sesja.md");
        const tresc = szablon ? await app.vault.read(szablon) : "---\nopis:\n---\n";
        plik = await app.vault.create(sciezka, tresc);
      }
      await app.workspace.getLeaf("tab").openFile(plik);
```