# Movie Search

A simple movie search app built with **React 18 + Vite** and **Bootstrap 5**.

Type a movie name, press **Search** (or Enter), and the app shows a grid of movie
cards fetched from the [OMDb API](https://www.omdbapi.com/). Click a card to open a
modal with the full details (plot, genre, director, actors, IMDb rating). You can
also click the heart on a card to save movies to your favorites — they are stored in
`localStorage`, so they stay after a refresh.

## 1. Get a free OMDb API key

1. Go to <https://www.omdbapi.com/apikey.aspx>.
2. Choose **Free** (1,000 requests per day), enter your email, and click **Submit**.
3. Open the confirmation email from OMDb and click the link inside.
4. Your API key will be shown on the page. Copy it.

## 2. Create the `.env` file

In the project folder, copy the example file and paste your key into it:

```bash
cp .env.example .env
```

Then open `.env` and change the value:

```
VITE_OMDB_API_KEY=your_api_key_here
```

> The `.env` file is listed in `.gitignore`, so your key is never committed to git.
> The variable must start with `VITE_`, otherwise Vite will not expose it to the app.

## 3. Run the app

```bash
npm install     # install the dependencies
npm run dev     # start the dev server (http://localhost:5173)
```

Other useful scripts:

```bash
npm run lint    # check the code with ESLint
npm run build   # create a production build in dist/
npm run preview # serve the production build locally
```

## 4. Deploy

The app is a static site, so it deploys easily to Vercel or Netlify:

**Vercel**

1. Push the project to GitHub, then import it at <https://vercel.com/new>.
2. Vercel detects Vite automatically. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Go to **Project → Settings → Environment Variables** and add
   `VITE_OMDB_API_KEY` with your key.
4. Deploy (and redeploy after adding the variable).

**Netlify**

1. Import the repository at <https://app.netlify.com/start/deploy-repository>.
2. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Go to **Site settings → Environment variables** and add `VITE_OMDB_API_KEY`.
4. Trigger a new deploy.

> Important: in both cases the environment variable must be added in the hosting
> dashboard (not only in your local `.env`), otherwise the deployed app will show
> an "Invalid API key" error.

## Project structure

```
src/
  components/
    NavBar.jsx      # dark navbar with the Favorites button
    SearchBar.jsx   # search input + button (form submit = Enter works)
    MovieList.jsx   # responsive grid of movies
    MovieCard.jsx   # one card: poster, title, year, type, heart button
    MovieModal.jsx  # full details of the clicked movie
  App.jsx           # holds all the state and the fetch functions
  App.css           # custom styles (Bootstrap does the rest)
  main.jsx          # entry point, imports Bootstrap CSS
```
