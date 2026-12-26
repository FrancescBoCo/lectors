# Lectors

Web de llibres recomanats per a lectors de primària, ESO i batxillerat: [lectors.einesobertes.cat](https://lectors.einesobertes.cat).

Cada llibre té un nivell lector orientatiu (MECR), etapa i curs, gèneres, valors i temes, i dues guies: una per a l'alumne i una per al mestre. Es pot filtrar per tots aquests criteris.

## Fitxers

- `index.html`: la web (un sol fitxer, sense dependències, amb el sistema de disseny Radix Themes replicat en CSS).
- `llibres.js`: la base de dades. Per afegir un llibre, copia un bloc `{ ... }` i omple'n els camps (n'hi ha l'explicació a l'inici del fitxer).
- `favicon.svg` i `apple-touch-icon.png`: icones de la web amb el logotip.
- `portades/`: portades pròpies, amb el nom `<id>.jpg` (p. ex. `illa-tresor.jpg`). Tenen prioritat sobre les d'internet.

## Reculls

- *De Robinson Crusoe a Peter Pan* (Vicenç Pagès Jordà, Proa, 2006): 28 clàssics juvenils.
- Selecció Lectors (primària): 21 lectures per a 3r–6è.

La resta de llibres del catàleg no pertanyen a cap recull i porten només el nivell, l'etapa i el curs orientatius.

## Publicar amb GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root. El fitxer `CNAME` ja apunta a `lectors.einesobertes.cat`; al DNS cal un registre CNAME de `lectors` cap a `<usuari>.github.io`.
