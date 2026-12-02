import { Navbar, Container, Button } from 'react-bootstrap'

// dark bar at the top. The button switches between search and favorites
function NavBar({ showFavorites, favoritesCount, onToggleView }) {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand className="fw-bold">Movie Search</Navbar.Brand>

        <Button variant={showFavorites ? 'outline-light' : 'primary'} onClick={onToggleView}>
          {showFavorites ? 'Back to search' : `Favorites (${favoritesCount})`}
        </Button>
      </Container>
    </Navbar>
  )
}

export default NavBar
