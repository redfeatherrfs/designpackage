import React, { useEffect } from 'react';
import Swiper from 'swiper/bundle';
import 'swiper/css';
import 'swiper/css/pagination';
import '../ShopPackagingSec.css';

// Import images
import TinContainers from '../images/Home/apparel-packaging-solution.webp.png';
import PopDisplays from '../images/Home/candle-packaging-solution.webp.png';
import StickersAndLabels from '../images/Home/bakery-and-cake-packaging-solution.webp.png';
import TissuePaperAndLiners from '../images/Home/apparel-packaging-solution.webp.png';
import PackingTape from '../images/Home/apparel-packaging-solution.webp.png';
import CardInserts from '../images/Home/apparel-packaging-solution.webp.png';

// Features data
const features = [
  {
    title: 'Tin Containers',
    image: TinContainers,
    description: 'Durable and stylish tin containers perfect for secure packaging and storage.',
  },
  {
    title: 'POP Displays',
    image: PopDisplays,
    description: 'Eye-catching point-of-purchase displays to enhance product visibility.',
  },
  {
    title: 'Stickers and Labels',
    image: StickersAndLabels,
    description: 'High-quality stickers and labels for branding and product information.',
  },
  {
    title: 'Tissue Paper and Liners',
    image: TissuePaperAndLiners,
    description: 'Soft and elegant tissue paper and liners for premium packaging solutions.',
  },
  {
    title: 'Packing Tape',
    image: PackingTape,
    description: 'Reliable packing tape for secure and professional packaging.',
  },
  {
    title: 'Card Inserts',
    image: CardInserts,
    description: 'Custom card inserts to add a personal touch to your packaging.',
  },
];

const ShopPackagingSec = () => {
  useEffect(() => {
    new Swiper('.swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        599: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        600: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 15,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        1200: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1400: {
          slidesPerView: 5,
          spaceBetween: 20,
        },
      },
    });
  }, []);

  return (
    <section className="full-width-section" style={{ width: '100%', margin: '0 auto' }}>
      <h2>Shop packaging solutions by industry needs</h2>
      <p>Find the perfect packaging solutions tailored to your industry niche.</p>

      <div className="swiper">
        <div className="swiper-wrapper">
          {features.map((feature, index) => (
            <div className="swiper-slide" key={index}>
              <img src={feature.image} alt={feature.title} />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        <div className="swiper-pagination"></div>
      </div>
    </section>
  );
};

export default ShopPackagingSec;
