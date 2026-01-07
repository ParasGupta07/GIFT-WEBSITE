import React from 'react';
import './Hero2.css';

export default function Hero1() {
  return (
    <div className='hero2-container'>
      <div className='hero2-left-box'>
        <div className='hero2-left-content'>
          <p className='hero2-left-upper-text'>Shop Online Gifts Under</p>
          <h1>$19.99</h1>
          <p className='hero2-left-lower-text'>SHOP NOW</p>
        </div>
        <div className='hero2-left-background'></div>
      </div>
      <div className='hero2-right-box'>
        <div className='hero2-right-content'>
          <p className='hero2-right-upper-text'>AMAZING GIFTS</p>
          <h1>30% Off home decor</h1>
          <p className='hero1-right-lower-text'>SHOP NOW</p>
        </div>
        <div className='hero2-right-background'></div>
      </div>
    </div>
  )
}
