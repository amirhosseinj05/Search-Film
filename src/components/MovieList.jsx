import { Row, Col } from 'react-bootstrap'
import MovieCard from './MovieCard'

// shows all movies in a responsive grid
function MovieList({ movies, favorites, onCardClick, onToggleFavorite }) {
  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {movies.map((movie) => {
        // check if this movie is already in the favorites
        const isFavorite = favorites.some((item) => item.imdbID === movie.imdbID)

        return (
          <Col key={movie.imdbID}>
            <MovieCard
              movie={movie}
              isFavorite={isFavorite}
              onClick={() => onCardClick(movie)}
              onToggleFavorite={() => onToggleFavorite(movie)}
            />
          </Col>
        )
      })}
    </Row>
  )
}

export default MovieList
