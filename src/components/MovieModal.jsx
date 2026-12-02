import { Modal, Spinner, Alert, Badge, Row, Col, Image } from 'react-bootstrap'

// shows the full details of the clicked movie
function MovieModal({ movie, details, loading, error, onClose }) {
  return (
    <Modal show={movie !== null} onHide={onClose} size="lg" centered>
      {movie && (
        <>
          <Modal.Header closeButton>
            <Modal.Title>
              {movie.Title} <span className="text-muted fs-5">({movie.Year})</span>
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {loading && (
              <div className="text-center py-4">
                <Spinner animation="border" />
                <p className="mt-2 text-muted">Loading details...</p>
              </div>
            )}

            {!loading && error && <Alert variant="danger">{error}</Alert>}

            {!loading && !error && details && (
              <Row className="g-4">
                <Col md={4}>
                  <Image
                    src={details.Poster !== 'N/A' ? details.Poster : '/no-poster.svg'}
                    alt={details.Title}
                    className="modal-poster w-100"
                    rounded
                  />
                </Col>

                <Col md={8}>
                  <p>{details.Plot}</p>

                  <p>
                    <strong>Genre:</strong>{' '}
                    {details.Genre !== 'N/A'
                      ? details.Genre.split(', ').map((genre) => (
                          <Badge bg="secondary" className="me-1" key={genre}>
                            {genre}
                          </Badge>
                        ))
                      : 'N/A'}
                  </p>

                  <p>
                    <strong>Director:</strong> {details.Director}
                  </p>

                  <p>
                    <strong>Actors:</strong> {details.Actors}
                  </p>

                  <p className="mb-0">
                    <strong>IMDb rating:</strong>{' '}
                    <Badge bg="warning" text="dark">
                      {details.imdbRating} / 10
                    </Badge>
                  </p>
                </Col>
              </Row>
            )}
          </Modal.Body>
        </>
      )}
    </Modal>
  )
}

export default MovieModal
