# Szerelőtábla gyakorló – alkatrészszekrényes változat

Böngészőben futó villamos szerelőtábla-szimulátor gyakorláshoz: vezetékezés, kapcsolók, relék, motor, hibák és ellenőrzés egyetlen `index.html` fájlban, telepítés nélkül.

Ez az [Arpokos/oktatopanel](https://github.com/Arpokos/oktatopanel) továbbfejlesztett forkja.

**Élő oldal:** <https://azapeti.github.io/oktatopanel/>

## Újdonságok a `main` ágon

A megújult felület váltotta fel a korábbi változatot. A feladatok közvetlen linkkel is megnyithatók. Az ellenőrzés először a hibákat és figyelmeztetéseket mutatja, a sikeres próbák listája külön lenyitható.

A [Lépcsőházi automata](https://azapeti.github.io/oktatopanel/#lepcsohaz) feladatban az ellenőrző korábban hibásnak jelezte a nullavezérlést. Most már a fázisvezérlést és a nullavezérlést is elfogadja, és mindkettőhöz külön minta tölthető be.

## Köszönet

Nagyon köszönjük **Arpokos**-nak az eredeti munkát. A szimuláció, a feladatok és az egész alkalmazás az ő ötlete és kódja, ez a fork csak építkezik rá. Az eredeti élő oldal: <https://arpokos.github.io/oktatopanel/>

## Mi változott az eredetihez képest

- **Alkatrészszekrény:** a tábla üresen indul. Az összecsukható szekrényben a `+` és `−` gombbal változtatható az alkatrészek száma.
- **Alkatrészek felhelyezése:** egy gombbal felkerül a feladathoz szükséges összes alkatrész. A mintamegoldás betöltése is automatikusan felrakja a hiányzókat.
- **90°-os vezetékek:** kapcsolóval átváltható derékszögű vezetékvezetésre.
- **Vízszintes feliratok:** a csoportnevek olvasható, vízszintes szövegek.
- **Sötét / világos téma:** a fejlécben váltható, és megjegyzi a választást.
- **Tábla háttér:** fa, sima színek vagy saját szín.
- A kiválasztott alkatrészek és a beállítások feladatonként / böngészőnként elmentődnek (`localStorage`).

## Használat

1. Nyisd meg az `index.html`-t böngészőben, vagy kapcsold be a GitHub Pages-t (*Settings → Pages → Deploy from a branch → `main` / root*).
2. Válassz feladatot, majd kattints az **Alkatrészek felhelyezése** gombra, vagy válogass a szekrényből.
3. Válassz vezetékszínt és két kapcsot. Próbáld ki a kapcsolást a kezelőoldalon, majd kattints a **Bekötés ellenőrzése** gombra.

### Lépcsőházi automata

Az `index.html#lepcsohaz` feladatban két minta tölthető be. A szimulált automata B bemenete fázissal (L) vagy nullával (N) is indítható. Mindhárom nyomókapcsolónál ugyanazt a vezérlést kell használni. A 4-es kimenet mindkét változatban a lámpa fázisát kapcsolja. A mintaválasztás nem befolyásolja az ellenőrzést.

Ez a szimulált készülék tulajdonsága. Valódi automatánál a gyártó adott típushoz tartozó kapcsolási rajza az irányadó.

## Tesztelés

A szimulátor és a mintamegoldások tesztjei Node.js 22-vel, külön csomagok nélkül futtathatók: `node --test tests/szimulator.test.cjs`.

## Licenc

Az eredeti repó licencfeltételei vonatkoznak erre a forkra is. Nézd meg a [Arpokos/oktatopanel](https://github.com/Arpokos/oktatopanel) licencét, és ha van `LICENSE` fájl, másold át ide.
