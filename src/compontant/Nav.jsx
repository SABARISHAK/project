import React from 'react';
import { Col, Dropdown, Row } from 'react-bootstrap';
import { FaPhoneAlt } from "react-icons/fa";
import logo from "../compontant/image/ChatGPT Image Sep 30, 2025, 03_34_50 PM.png";

import { FiAlignLeft } from "react-icons/fi";
import { FiAlignJustify } from "react-icons/fi";

const goldHoverStyle = `<style>
  .gold-hover:hover {
    color: gold !important;
    cursor: pointer;
    transition: color 0.2s;
  }
</style>`;

const Nav = () => {
  return (
    <>

      {typeof document !== 'undefined' && document.head.insertAdjacentHTML('beforeend', goldHoverStyle)}
      <div className='homebox'>
        <Row style={{ margin: "0px" }}  >
          <Col className='top_con' lg={6} md={6} sm={6} xs={6}><FaPhoneAlt />7418166975</Col>
          <Col lg={4} md={4} sm={4} xs={4}>Language <select>
            <option>English</option>
            <option>Tamil</option>
          </select></Col>

        </Row>
        <div className='Home_nav'>
          <Row className='nav'>
            <Col lg={4} md={4} sm={4} xs={4} className="gold-hover"><img className='logo' src={logo} alt='logo' /></Col>
            <Col lg={2} md={2} sm={2} xs={2} className="gold-hover">Home</Col>
            <Col lg={2} md={2} sm={2} xs={2} className="gold-hover">About us </Col>
            <Col lg={2} md={2} sm={2} xs={2} className="gold-hover">Collections</Col>
            <Col lg={1} md={1} sm={1} xs={1} className="gold-hover">Sign up</Col>

          </Row>


        </div>
        <div className='Home_nav2'>
          <Row style={{ margin: "0px" }}>
            <Col lg={8} md={8} sm={8} xs={8} className="gold-hover">
              <img className='logo' src={logo} alt='logo' />
            </Col>

            <Col lg={4} md={4} sm={4} xs={4}  >

              <Dropdown>
                <Dropdown.Toggle  className='options' style={{background:"#90BE96" ,border:"0px solid white"}} >
                   <FiAlignJustify />
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Home</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">About us </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">Collections</Dropdown.Item>
                  <Dropdown.Item href="#/action-4">Sign up</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* <select className='options' >
              <option>
                <div><FiAlignLeft style={{color:"blue"}} /> <FiAlignJustify /> </div>
              </option>
              <option  >Home</option>
              <option >About us </option>
              <option >Collections</option>
              <option >Sign up</option></select> */}
            </Col>
            
          </Row>
        </div>



      </div>

    </>
  );
};

export default Nav;