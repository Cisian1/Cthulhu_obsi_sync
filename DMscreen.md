---
banner: "https://f1lm.home.blog/wp-content/uploads/2019/04/wu7uiao.jpg"
banner_y: 0.31734
cs:
scale_pixels_range: 1
czas_gry: NaN:NaN
obsidianUIMode: preview
---
t## Przewodnik Bedford

| ![[Obrazek_Benford.png\|hsmall+wsmall+center]] | ![[mindtreee.jpg\|hsmall+wsmall+center]] |
| ---------------------------------------------- | ---------------------------------------- |
| [[1Benford\|Mapa Miasta]]                      | [[Kręgosłup.canvas\|Scenariusz]]         |
> [!note|tabela] Postacie
> ```dataview
> TABLE WITHOUT ID
>   file.link AS "Imię i nazwisko",
>   stanowisko AS "Stanowisko",
>   zamieszkanie AS "Zamieszkanie",
>   opis AS "Opis",
>   regexreplace(file.folder, "^.*/", "") AS "Typ",
>   dateformat(file.ctime, "dd.MM.yyyy") AS "Utworzono"
> WHERE contains(lower(file.folder), "postacie")
>   AND file.name != "Postacie"
>   AND !contains(lower(file.path), "szablon")
> SORT file.ctime DESC
> ```

> [!note|uklad]
> |  |  |  |
> | --- | --- | --- |
> | ![[Panel - Lewa]] | ![[Panel - Środek]] | ![[Panel - Prawa]] |
