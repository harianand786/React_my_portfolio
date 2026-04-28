import React from 'react';
import './slider.css';

const topSliderImages = [
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
  "https://images.unsplash.com/photo-1512496015851-a1fb8cbd0db0?w=500&q=80",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500&q=80",
  "https://images.unsplash.com/photo-1571781454593-376044715dc9?w=500&q=80",
  "https://images.unsplash.com/photo-1616683681077-4c0792167d4f?w=500&q=80",
];

const bottomSliderImages = [
  "https://images.unsplash.com/photo-1583241475880-083f84372725?w=500&q=80",
  "https://images.unsplash.com/photo-1526379344406-fcbb36a28fd5?w=500&q=80",
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80",
  "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&q=80",
  "https://images.unsplash.com/photo-1629198688000-71f23e745642?w=500&q=80",
];

const SliderCard = ({ image, icon }) => (
  <div className="slider-card">
    <img src={image} alt="Beauty style" />
    <div className="slider-overlay">
      <i className={`fas ${icon}`}></i>
    </div>
  </div>
);

const SliderGroup = ({ images, icon }) => (
  <div className="slider-group">
    {images.map((img, idx) => (
      <SliderCard key={idx} image={img} icon={icon} />
    ))}
  </div>
);

const DoubleSlider = () => {
  return (
    <div className="double-slider-section">
      <div className="slider-wrapper">
        <div className="slider-track top-track">
          <SliderGroup images={topSliderImages} icon="fa-heart" />
          <SliderGroup images={topSliderImages} icon="fa-heart" />
        </div>
      </div>

      <div className="slider-wrapper">
        <div className="slider-track bottom-track">
          <SliderGroup images={bottomSliderImages} icon="fa-star" />
          <SliderGroup images={bottomSliderImages} icon="fa-star" />
        </div>
      </div>
    </div>
  );
};

export default DoubleSlider;
