import { useEffect, useState } from 'react'
import { Container, Spinner, Alert } from 'react-bootstrap'
import NavBar from './components/NavBar'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieModal from './components/MovieModal'
import './App.css'

// the API key comes from the .env file
const API_KEY = import.meta.env.VITE_OMDB_API_KEY

function App() {
  // search bar + search results
  const [searchText, setSearchText] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // favorites view (the navbar button switches between the two views)
  const [showFavorites, setShowFavorites] = useState(false)

  // read the saved favorites once when the app starts
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  // the movie details modal
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [details, setDetails] = useState(null)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [detailsError, setDetailsError] = useState('')

  // save the favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // get movies from the API when the form is submitted (button or Enter)
  async function searchMovies(event) {
    event.preventDefault() // stop the page from reloading

    const text = searchText.trim()
    if (!text) {
      setMovies([])
      setError('Please type a movie name first.')
      return
    }

    setLoading(true)
    setError('')
    setMovies([])

    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(text)}`
      const response = await fetch(url)
      const data = await response.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
      } else if (data.Error === 'Movie not found!') {
        setError('Movie not found. Try another name.')
      } else {
        // for example: invalid API key or "too many results"
        setError(data.Error)
      }
    } catch {
      setError('Something went wrong. Check your internet connection.')
    } finally {
      setLoading(false)
    }
  }

  // open the modal and get the full details for one movie
  async function openMovie(movie) {
    setSelectedMovie(movie)
    setDetails(null)
    setDetailsError('')
    setDetailsLoading(true)

    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=full`
      const response = await fetch(url)
      const data = await response.json()

      if (data.Response === 'True') {
        setDetails(data)
      } else {
        setDetailsError('Could not load the movie details.')
      }
    } catch {
      setDetailsError('Could not load the movie details. Check your connection.')
    } finally {
      setDetailsLoading(false)
    }
  }

  // close the modal
  function closeModal() {
    setSelectedMovie(null)
    setDetails(null)
    setDetailsError('')
  }

  // add a movie to the favorites, or remove it if it is already there
  function toggleFavorite(movie) {
    const isSaved = favorites.some((item) => item.imdbID === movie.imdbID)

    if (isSaved) {
      setFavorites(favorites.filter((item) => item.imdbID !== movie.imdbID))
    } else {
      setFavorites([...favorites, movie])
    }
  }

  return (
    <>
      <NavBar
        showFavorites={showFavorites}
        favoritesCount={favorites.length}
        onToggleView={() => setShowFavorites(!showFavorites)}
      />

      <Container className="main-content pb-5">
        {showFavorites ? (
          // ---------- view 2: my favorites ----------
          favorites.length === 0 ? (
            <Alert variant="secondary">
              You have no favorites yet. Click the heart on a movie to save it.
            </Alert>
          ) : (
            <>
              <h2 className="section-title">My favorites</h2>
              <MovieList
                movies={favorites}
                favorites={favorites}
                onCardClick={openMovie}
                onToggleFavorite={toggleFavorite}
              />
            </>
          )
        ) : (
          // ---------- view 1: search ----------
          <>
            <SearchBar
              searchText={searchText}
              onSearchTextChange={setSearchText}
              onSearch={searchMovies}
              loading={loading}
            />

            {loading && (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2 text-muted">Searching movies...</p>
              </div>
            )}

            {!loading && error && <Alert variant="warning">{error}</Alert>}

            {!loading && !error && movies.length === 0 && (
              <div className="welcome text-center">
                <h2>Welcome to Movie Search</h2>
                <p className="text-muted">
                  Search for any movie to see its poster and details.
                </p>
                <p>
                  Try searching for <strong>Batman</strong>.
                </p>
              </div>
            )}

            {!loading && !error && movies.length > 0 && (
              <>
                <h2 className="section-title">Results</h2>
                <MovieList
                  movies={movies}
                  favorites={favorites}
                  onCardClick={openMovie}
                  onToggleFavorite={toggleFavorite}
                />
              </>
            )}
          </>
        )}
      </Container>

      <MovieModal
        movie={selectedMovie}
        details={details}
        loading={detailsLoading}
        error={detailsError}
        onClose={closeModal}
      />
    </>
  )
}

export default App
