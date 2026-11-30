# Academic CV — GitHub Pages

Sito statico in inglese di Alessandro Piergallini. Nessuna installazione, API, libreria o server richiesti.

## Anteprima in Visual Studio Code
1. Estrai lo ZIP in una cartella.
2. Apri VS Code > File > Open Folder e seleziona la cartella estratta.
3. Apri `index.html` dal file explorer di Windows con il browser. In alternativa usa l'estensione Live Server (opzionale).

## Personalizzazione
- `index.html`: testo, sezioni, link, pubblicazioni.
- `style.css`: colori (variabili in alto), font e layout responsive.
- `script.js`: menu mobile, tema chiaro/scuro, filtro pubblicazioni.
- `assets/profile.svg`: immagine segnaposto.
- Per sostituire la foto, copia un tuo file `profile.jpg` dentro `assets`, poi in `index.html` cambia `src="assets/profile.svg"` in `src="assets/profile.jpg"` e il testo `alt` in `Portrait of Alessandro Piergallini`. Se vuoi sostituire anche la favicon, modifica il relativo link nell'head (e il tipo MIME).
- Se aggiungi pubblicazioni o progetti, aggiorna anche i numeri nella sezione `.stats` in `index.html`.
- Il PDF originale, il telefono, l'indirizzo dettagliato e le email dei referenti non sono pubblicati. L'email istituzionale è mantenuta come contatto pubblico. Verifica i dati prima della pubblicazione; non caricare il PDF originale se non hai eliminato il telefono.

## Pubblicazione gratuita su GitHub Pages
1. Accedi a GitHub con il tuo account `Akepjack`.
2. Crea un repository pubblico chiamato `Akepjack.github.io` (se esiste già, usa quello).
3. Carica `index.html`, `style.css`, `script.js`, la cartella `assets`, `README.md` e `.nojekyll` nella radice del repository; non caricare lo ZIP né la cartella contenitore.
4. Commit changes. Vai su Settings > Pages > Build and deployment > Source > Deploy from a branch. Seleziona `main` e `/(root)`, poi Save.
5. Quando GitHub Pages ha completato il deploy, apri https://akepjack.github.io/ .

Guida ufficiale: https://docs.github.com/en/pages/quickstart

I dati e i link provengono dal CV fornito. Lo stato delle pubblicazioni è riportato come nel CV; non è stato verificato online.
