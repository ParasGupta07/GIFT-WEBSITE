import React, { useState } from 'react';
import './Homeproduct.css';
import Iconbox from '../elements/Iconbox';
import ImageLoader from '../loader/ImageLoader'

const cardData = [
  {
    image: "/images/homeproduct/product1.jpg",
    price: "$132",
    title: "Hallmark Stuffed Snoopy"
  },
  {
    image: "/images/homeproduct/product2.jpg",
    price: "$112",
    prevprice: "$141",
    title: "Throated Hummingbird Statue Figurine"
  },
  {
    image: "/images/homeproduct/product3.jpg",
    price: "$92",
    prevprice: "$117",
    title: "The Golden Girls Perpetual Calendar"
  },
  {
    image: "/images/homeproduct/product4.jpg",
    price: "$148",
    prevprice: "$187",
    title: "The Bum Box"
  },
  {
    image: "/images/homeproduct/product5.jpg",
    price: "$63",
    prevprice: "$105",
    title: "Soleil Stretchy Ball Bead Mask Necklace"
  },
  {
    image: "/images/homeproduct/product6.jpg",
    price: "$70",
    prevprice: "$100",
    title: "Snoopy with Hearts Garland"
  },
  {
    image: "/images/homeproduct/product7.jpg",
    price: "$112",
    prevprice: "$162",
    title: "Rectangular aluminium tray"
  },
  {
    image: "/images/homeproduct/product8.jpg",
    price: "$87",
    prevprice: "$145",
    title: "NICI Toucan Bag Pendant Faux"
  }
];

export default function Homeproduct() {
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false); 

  const handleZoomClick = (image) => {
    setIsLoading(true); 
    setTimeout(() => {
      setFullScreenImage(image); 
      setIsLoading(false); 
    }, 1200);
  };

  const handleCloseClick = () => {
    setFullScreenImage(null);
  };

  const chunkedData = [];
  for (let i = 0; i < cardData.length; i += 4) {
    chunkedData.push(cardData.slice(i, i + 4));
  }

  return (
    <div className='homeproduct-container'>
      <div className="homeproduct-main-heading">
        Feature items<br/><span>.........................</span>
      </div>
      {chunkedData.map((chunk, index) => (
        <div className="card-container" key={index}>
          {chunk.map((card, cardIndex) => (
            <div className="card" key={cardIndex}>
              <img src={card.image} alt={card.title} className="card-image" />
              <div className="card-details">
                <div className="text-price">{card.price}<span className='text-prevprice'>{card.prevprice}</span></div>
                <div className="text-title">{card.title}</div>
              </div>
              <div className="card-button">
                <Iconbox onZoomClick={() => handleZoomClick(card.image)} />
              </div>
            </div>
          ))}
        </div>
      ))}

      {isLoading && (
        <div className="fullscreen-container">
          <ImageLoader />
        </div>
      )}

      {fullScreenImage && !isLoading && (
        <div className="fullscreen-container" onClick={handleCloseClick}>
          <img src={fullScreenImage} alt="Full Screen" className="fullscreen-image" />
        </div>
      )}
    </div>
  );
}
