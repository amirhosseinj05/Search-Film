import { Card, Badge, Button } from 'react-bootstrap'

// one movie in the grid. Clicking the card opens the modal
function MovieCard({ movie, isFavorite, onClick, onToggleFavorite }) {
  // OMDb returns "N/A" when a movie has no poster
  const poster = movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.svg'

  return (
    <Card className="movie-card h-100" onClick={onClick}>
      <Card.Img variant="top" src={poster} alt={movie.Title} />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Card.Title>{movie.Title}</Card.Title>

          {/* the heart stops the click so it does not open the modal */}
          <Button
            variant="link"
            className="favorite-button p-0"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            onClick={(event) => {
              event.stopPropagation()
              onToggleFavorite()
            }}
          >
            {isFavorite ? '❤️' : '🤍'}
          </Button>
        </div>

        <div className="mt-auto pt-2">
          <Badge bg="secondary" className="me-1">
            {movie.Year}
          </Badge>
          <Badge bg="info">{movie.Type}</Badge>
        </div>
      </Card.Body>
    </Card>
  )
}

export default MovieCard
