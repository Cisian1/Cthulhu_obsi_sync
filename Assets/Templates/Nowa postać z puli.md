<%*
// 1. Definiujemy ścieżki (wymagane są pełne ścieżki z rozszerzeniem .md dla plików)
const pulaFilePath = "Invisible/Pula imion.md";
const templateFilePath = "Assets/Templates/Postacie.md";
const folderWaznePath = "Postacie/Postaci ważen";
const folderPobocznePath = "Postacie/Postacie poboczen";

// 2. Pobieramy plik z pulą imion
const pulaFile = app.vault.getAbstractFileByPath(pulaFilePath);
if (!pulaFile) {
    new Notice("Błąd: Nie znaleziono pliku 'Pula imion.md'!");
    return;
}

const pulaContent = await app.vault.read(pulaFile);
const lines = pulaContent.split('\n');
const dostepneImiona = [];

// 3. Wyciągamy niezaznaczone imiona
for (let line of lines) {
    if (line.trim().startsWith("- [ ]")) {
        let name = line.replace("- [ ]", "").trim();
        if (name) dostepneImiona.push(name);
    }
}

if (dostepneImiona.length === 0) {
    new Notice("Brak dostępnych imion w puli!");
    return;
}

// 4. Wybór imienia
const wybraneImie = await tp.system.suggester(dostepneImiona, dostepneImiona);
if (!wybraneImie) return; // Przerwanie, jeśli anulowano

// 5. Wybór folderu
const opcjeWyswietlane = ["Ważna postać (Postaci ważen)", "Postać poboczna (Postacie poboczen)"];
const opcjeFolderow = [folderWaznePath, folderPobocznePath];
const wybranyFolderPath = await tp.system.suggester(opcjeWyswietlane, opcjeFolderow);
if (!wybranyFolderPath) return; // Przerwanie, jeśli anulowano

// 6. Pobranie obiektów szablonu i folderu docelowego
const templateFile = app.vault.getAbstractFileByPath(templateFilePath);
const destinationFolder = app.vault.getAbstractFileByPath(wybranyFolderPath);

if (!templateFile) {
    new Notice("Błąd: Nie znaleziono pliku szablonu 'Postacie.md'!");
    return;
}

// 7. Utworzenie NOWEGO pliku z szablonu, nadanie nazwy, otwarcie go (true) i zapisanie w wybranym folderze
await tp.file.create_new(templateFile, wybraneImie, true, destinationFolder);

// 8. Odhaczenie imienia w puli
const zaktualizowanaPula = pulaContent.replace(`- [ ] ${wybraneImie}`, `- [x] ${wybraneImie}`);
await app.vault.modify(pulaFile, zaktualizowanaPula);

new Notice("Utworzono nową postać: " + wybraneImie);
_%>

