import React from 'react';
import './Homepage.css';
import SliderComponent from '../slider/SliderComponent';
import Hero1 from '../hero/Hero1';
import Hero2 from '../hero/Hero2';
import Homeproduct from '../homeproduct/Homeproduct';
import Homecase from '../homeproduct/Homecase';

const Homepage = () => {
    return (
        <div className="homepage-container">
            <div className="left-section">
                <div className="menu-box">
                    <ul className="menu-items">
                        <li><a href="#garment-care">Garment Care</a></li>
                        <li><a href="#home-living">Home & Living</a></li>
                        <li><a href="#jewelry-accessories">Jewelry & Accessories</a></li>
                        <li><a href="#occasion-gifts">Occasion Gifts</a></li>
                        <li><a href="#office-stationery">Office & Stationery</a></li>
                        <li><a href="#personalised-gifts">Personalised Gifts</a></li>
                        <li><a href="#uncategorized">Uncategorized</a></li>
                    </ul>
                </div>
                <div className="left-icon-boxes">
                    <div className="left-icon-box1 left-icon-box">
                        <img width="60" height="60" src="https://img.icons8.com/carbon-copy/100/000000/gift.png" alt="gift"/>
                        <h3>Delivering quality gifts</h3>
                        <p>information on its origins</p>
                    </div>
                    <div className="left-icon-box2 left-icon-box">
                        <img width="60" height="60" src="https://img.icons8.com/carbon-copy/100/000000/thumb-up.png" alt="thumb"/>
                        <h3>Gifts for all occasions</h3>
                        <p>Variants and technical</p>
                    </div>
                    <div className="left-icon-box3 left-icon-box">
                        <img width="60" height="60" src="https://img.icons8.com/carbon-copy/100/000000/confetti.png" alt="confetti"/>
                        <h3>Great customer service</h3>
                        <p>random Lipsum generator</p>
                    </div>
                </div>
                <div className="left-extra-container">
                    <div className="left-extra-container-heading">Top Holiday</div>
                    <div className="left-extra-container-subheading">GIFT IDEAS</div>
                    <img className="left-extra-container-image" src="/images/hero2/extra.jpg" alt="product"/>
                    <div className="left-extra-container-content">SHOP NOW</div>
                </div>
                <div className="homepage-articles-container">
                    <div className="homeproduct-articles-main-heading">
                    Articles<br/><span>.................</span>
                    </div>
                    <div className="homeproduct-first-article">
                    <div className="homeproduct-m-article-heading">Promotional Advertising Specialty You Ve Waited</div>
                    <div className="homeproduct-m-article-1line">
                        <div>By: <span>admin</span></div>
                        <div>Post on: <span>June 22, 2024</span></div>
                    </div>
                    <br/><span className='article-underline'>. . . . . . . . . . . . . .</span>
                    </div>
                    <div className="homeproduct-second-article">
                    <div className="homeproduct-m-article-heading">What Is The Big R For Marketing Your Business</div>
                    <div className="homeproduct-m-article-1line">
                        <div>By: <span>admin</span></div>
                        <div>Post on: <span>June 21, 2024</span></div>
                    </div>
                    <br/><span className='article-underline'>. . . . . . . . . . . . . .</span>
                    </div>
                    <div className="homeproduct-third-article">
                    <div className="homeproduct-m-article-heading">Promotional Advertising Specialty You Ve Waited</div>
                    <div className="homeproduct-m-article-1line">
                        <div>By: <span>admin</span></div>
                        <div>Post on: <span>June 20, 2024</span></div>
                    </div>
                    <br/><span className='article-underline'>. . . . . . . . . . . . . .</span>
                    </div>
                    <div className="homepage-articles-more">VIEW MORE ARTICLES</div>
                </div>
            </div>
            <div className="right-section">
                <SliderComponent/>
                <Hero1/>
                <Homeproduct/>
                <Hero2/>
                <Homecase/>
            </div>
        </div>
    );
}

export default Homepage;
