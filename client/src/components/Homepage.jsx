import { useState, useEffect } from 'react';
import API from '../API';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';

function Homepage(props) {
    const [photo, setPhoto] = useState([]);
    const [index, setIndex] = useState(0);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const data = await API.search(props.query, 3);
                //console.log(data);
                setPhoto(data);
                setIndex(0);
                setError("");
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
    };

    fetchData();
}, [props.query]);

if(loading) return <div>Loading...</div>;
if(error) return <div>{error}</div>;
if(photo.length === 0) return <div>No photos found.</div>;

const photoSelected = photo[index];

return (
    <Container fluid className="mt-3">
        <Row>
            <Col xs={12} md={3} className="d-flex flex-column gap-2">
                {photo.map((p, i) => (
                    <Button key={p.id} variant={i===index ? "primary" : "outline-primary"} onClick={() => setIndex(i)} className = "text-start">
                    Photo {i+1}
                    </Button>
                    ))}
            </Col>
            <Col xs={12} md={9}>
                <Row className="mb-2">
                    <Col className="d-flex justify-content-center">
                       <a href={photoSelected.photographer_url} target="_blank" className="fw-bold fs-5 text-decoration-none">
                        {photoSelected.photographer}</a>
                  </Col>
                </Row>
                <Row>
                    <Col className="d-flex justify-content-center">
                        <Image src={photoSelected.src.large} alt={photoSelected.alt} thumbnail fluid 
                        style={{ maxHeight: "600px" }}/>
                    </Col>
                </Row>
                <Row className="mt-3">
                    {photo.map((p, i) => (
                    <Col key={p.id} xs={4}>
                        <Image src={p.src.small} alt={p.alt} thumbnail onClick={() => setIndex(i)} style={{
                            cursor: "pointer",
                            border: i === index ? "3px solid #007bff" : "3px solid transparent",
                            height: "150px", width: "100%", objectFit: "cover"}} />
                    </Col>
                    ))}
                </Row>
            </Col>
        </Row>
    </Container>
);
}

export default Homepage;