import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import img1 from './image/saree2.png';
import { Col, Row } from 'react-bootstrap';


const fadeIn = {
  animation: 'fadeIn 1.2s ease forwards'
};
const slideIn = {
  animation: 'slideIn 1.2s ease forwards'
};

const Home = () => {
  return (
    <>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <Row className='main-con' style={{ margin: "0px" }}>
        <Col lg={4} md={4} sm={4} xs={12} className='main_text'>
          <div className='heading' style={fadeIn}>
            <h3 className='heading_two'>New season</h3>
            <p className='side_contant'>
              Elegant silk sarees available in royal blue, deep violet, bright pink, and classic maroon — each with a rich golden zari border for a graceful traditional look.
            </p>
          </div>
        </Col>
        <Col lg={8} md={8} sm={8} xs={12} className='main_text'>
          <div className='img1'>
            <img
              src={img1}
              alt='img1'
              style={fadeIn}
            />
          </div>
        </Col>
      </Row>

    </>
  );
};

export default Home;