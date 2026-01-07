import React from 'react';
import './Hero1.css';

export default function Hero1() {
  return (
    <div className='hero1-container'>
      <div className='left-box'>
        <div className='left-content'>
          <p className='hero1-left-upper-text'>Clearance Sale</p>
          <h1>Women's Day</h1>
          <p className='hero1-left-lower-text'>SHOP NOW</p>
        </div>
        <div className='left-background'></div>
      </div>
      <div className='right-box'>
        <div className='right-content'>
          <p className='hero1-right-upper-text'>Holiday Offers</p>
          <h1>Sale 50% Off</h1>
          <p className='hero1-right-lower-text'>CODE GRS18</p>
        </div>
        <div className='right-background'></div>
      </div>
    </div>
  )
}
