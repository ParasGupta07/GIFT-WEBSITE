import React from 'react';
import './Homecase.css';

export default function Homecase() {
  return (
    <div className='homecase-container'>
      <div className="homecase-main-heading">
        Gift kits & baskets<br/><span>.........................</span>
      </div>
      <div className="inner-homecase-container">
         <div className="inner-homecase-card-container">
            <article className="inner-homecase-card-article">
               <img src="/images/homecase/case1.jpg" alt="image" className="inner-homecase-card-image"/>
               <div className="inner-homecase-card-data">
                  <span className="inner-homecase-card-description">6 items</span>
                  <h2 className="inner-homecase-card-title">For Him</h2>
                  <a href="#" className="inner-homecase-card-button">Read More</a>
               </div>
            </article>

            <article className="inner-homecase-card-article">
               <img src="/images/homecase/case2.jpg" alt="image" className="inner-homecase-card-image"/>
               <div className="inner-homecase-card-data">
                  <span className="inner-homecase-card-description">7 items</span>
                  <h2 className="inner-homecase-card-title">For Baby</h2>
                  <a href="#" className="inner-homecase-card-button">Read More</a>
               </div>
            </article>

            <article className="inner-homecase-card-article">
               <img src="/images/homecase/case3.jpg" alt="image" className="inner-homecase-card-image"/>
               <div className="inner-homecase-card-data">
                  <span className="inner-homecase-card-description">8 items</span>
                  <h2 className="inner-homecase-card-title">For Her</h2>
                  <a href="#" className="inner-homecase-card-button">Read More</a>
               </div>
            </article>
         </div>
      </div>
    </div>
  )
}
