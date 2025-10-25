import React from 'react';
import '../styles/Noticias.css';
import Container from 'react-bootstrap/Container';
import {Row,Col,Card} from 'react-bootstrap';

function DetailsNoticias ({noticia}) {
     if (!noticia) return null;
  return (
    <Container className='details-noticias'>
      <Row>
        <Col>
            {/* Card for individual news item */}
             <Card className='card-noticia'>
              <Card.Body>
                <Card.Title className='card-title'>{noticia.titulo}</Card.Title>
                <Card.Text className='card-text'>{noticia.contenido}</Card.Text>
                <Card.Text className='card-date'>{noticia.autor}</Card.Text>
                 <Card.Text className='card-date'>{JSON.stringify(noticia.fecha)}</Card.Text>
              </Card.Body>
            </Card>
        
        </Col>
      </Row>
    </Container>  
  );
}
export default DetailsNoticias;