import React, { useState, useEffect, useRef } from 'react';
import { TypeAnimation } from 'react-type-animation';
import './Info.css';

const Info = () => {
    return (
        <>
            <div id="hero"  className="d-flex align-items-center">
                <div className="container">
                    <h1>
                    <TypeAnimation
                    sequence={[
                        
                    
                        'Welcome to D-Med',
                        2000,
                        ' ',
                        1000, 
                        
                    
                    ]}
                    wrapper="span"
                    speed={50}
                    style={{ display: 'inline-block' }}
                    repeat={Infinity}
                    /></h1>
                    <h3>The Future of medical records is BLOCKCHAIN</h3>
                </div>
            </div>
        </>
    )
}
export default Info;
