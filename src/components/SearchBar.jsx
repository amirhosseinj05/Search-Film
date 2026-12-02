import { Form, Button, Row, Col } from 'react-bootstrap'

// the search box. Submitting the form covers both the button and the Enter key
function SearchBar({ searchText, onSearchTextChange, onSearch, loading }) {
  return (
    <Form onSubmit={onSearch} className="mb-4">
      <Row className="g-2">
        <Col xs={12} md>
          <Form.Control
            type="text"
            placeholder="Type a movie name, e.g. Batman"
            value={searchText}
            onChange={(event) => onSearchTextChange(event.target.value)}
          />
        </Col>
        <Col xs={12} sm={4} md={3} lg={2}>
          <Button type="submit" variant="primary" className="w-100" disabled={loading}>
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  )
}

export default SearchBar
