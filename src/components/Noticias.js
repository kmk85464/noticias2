import React, { useState,useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import {Row,Col, Button} from 'react-bootstrap';
import '../styles/Noticias.css';
import DetailsNoticias from './DetailsNoticias.js';
function Noticias () {
  //variable para estado noticias
  const [noticias, setNoticias] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0); // índice de la noticia actual

  //logica para botontes siguiente y anterior
  const handleNext = () => {
    if (currentIndex < noticias.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  const handlePrevious = () => {
      if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
        }
  }

  //fecth datos
  
  useEffect(() => {
    const fetchNoticias = async () => {
    try {
      const response = await fetch('/noticias.json'); 
      const data = await response.json();
       setNoticias(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching noticias:', error);
    }
  };
    fetchNoticias();
  }, []);

   if (noticias.length === 0) return <p>Loading noticias...</p>

  return (
   
    <Container className='noticias'>
      <Row>
        <Col>
          <h2 className='h2'>Latest News</h2>
          {noticias.length > 0  && noticias[currentIndex] ? (
             <>
             <DetailsNoticias noticia={noticias[currentIndex]} />

             <div className="mt-3">
            <Button onClick={handlePrevious} disabled={currentIndex === 0} className="me-2">
              Anterior
            </Button>
            <Button onClick={handleNext} disabled={currentIndex === noticias.length - 1}>
              Siguiente
            </Button>
          </div>
            </>
                
          ) : (
            <p>No news available.</p>
          )}
        
        
        </Col>
      
      </Row>
      
    </Container> 
 
  );
}
export default Noticias;