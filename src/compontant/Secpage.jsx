import React from 'react'
import sareeimg from "./image/saree7.png";
import { Button, Col, Row } from 'react-bootstrap';
import sareeimg1 from "./image/saree6.jpg";
import sareeimg2 from "./image/npwaa_512.jpg";
import './Secpage.css'
const Secpage = () => {
    
  return (
    <div className='mainbox_sec'>
      <div className='fast_salling'>
        <h2 ><label className='line'>-</label>Fast Selling<label className='line'>-</label></h2>

      </div>
      <div className='mainbox_secimg'>
        <Row style={{ margin: "0px" }}>
       
          <Col className='saree_name' lg={4} md={4} sm={4} xs={4}> <img className='sareeimg' src={sareeimg} /><h4 className='sareename1'>Traditional Paithani Cotton Silk Sarees With Contrast Blouse Piece</h4><div className='price_saree'>
            Price:250</div><Button>Add to cart</Button></Col>
          <Col className='saree_name' lg={4} md={4} sm={4} xs={4}> <img className='sareeimg' src={sareeimg1} /><h4 className='sareename1'>Traditional Paithani Cotton Silk Sarees With Contrast Blouse Piece</h4><div className='price_saree'>
            Price:250</div><Button>Add to cart</Button></Col>
          <Col className='saree_name' lg={4} md={4} sm={4} xs={4}><img className='sareeimg' src={sareeimg2} /><h4 className='sareename1'>Traditional Paithani Cotton Silk Sarees With Contrast Blouse Piece</h4><div className='price_saree'>
            Price:250</div><Button>Add to cart</Button></Col>
         
        </Row>
      </div>
    </div>

  )
}

export default Secpage