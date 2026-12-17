# Szerelőtábla gyakorló – alkatrészszekrényes változat

Böngészőben futó villamos szerelőtábla-szimulátor gyakorláshoz: vezetékezés, kapcsolók, relék, motor, hibák és ellenőrzés egyetlen `index.html` fájlban, telepítés nélkül.

Ez az [Arpokos/oktatopanel](https://github.com/Arpokos/oktatopanel) továbbfejlesztett forkja.

**Élő oldal:** <https://azapeti.github.io/oktatopanel/>

## Köszönet

Nagyon köszönjük **Arpokos**-nak az eredeti munkát. A szimuláció, a feladatok és az egész alkalmazás az ő ötlete és kódja, ez a fork csak építkezik rá. Az eredeti élő oldal: <https://arpokos.github.io/oktatopanel/>

## Mi változott az eredetihez képest

- **Alkatrészszekrény:** a tábla üresen indul, minden alkatrészt a szekrényből lehet felrakni (`+ Hozzáad` / `−`). Egy alkatrészből legfeljebb annyi tehető fel, amennyi az eredeti táblán volt.
- **Feladat alkatrészei:** egy gombbal felkerül a feladathoz szükséges összes alkatrész. A mintamegoldás betöltése is automatikusan felrakja a hiányzókat.
- **90°-os vezetékek:** kapcsolóval átváltható derékszögű vezetékvezetésre.
- **Vízszintes feliratok:** a csoportnevek olvasható, vízszintes szövegek.
- **Sötét / világos téma:** a fejlécben váltható, és megjegyzi a választást.
- **Tábla háttér:** fa, sima színek vagy saját szín.
- A kiválasztott alkatrészek és a beállítások feladatonként / böngészőnként elmentődnek (`localStorage`).

## Használat

1. Nyisd meg az `index.html`-t böngészőben, vagy kapcsold be a GitHub Pages-t (*Settings → Pages → Deploy from a branch → `main` / root*).
2. Válassz feladatot, majd rakd fel az alkatrészeket a szekrényből.
3. Kösd be a vezetékeket a sorkapcsokon, próbáld ki a kezelőoldalon, végül nyomd meg az ellenőrzést.

## Licenc

Az eredeti repó licencfeltételei vonatkoznak erre a forkra is. Nézd meg a [Arpokos/oktatopanel](https://github.com/Arpokos/oktatopanel) licencét, és ha van `LICENSE` fájl, másold át ide.
