import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import BannerSec from '../components/BannerSection';
import LogoSection from '../components/logos';
import ServicesSlider from '../components/Serviceslider';
import ProductPackagingSec from '../components/ProductPackagingSec';
import ShopPackagingSec from '../components/ShopPackagingSec';
import DoubleImage from '../components/DoubleImage';



const Home = () => {
    return (
        <>
                   <HeaderSection/>
                   <BannerSec/>
                   <LogoSection />
                   <ServicesSlider/>
                   <ProductPackagingSec/>
                   <ShopPackagingSec/>
                   <DoubleImage />






        </>
    );
};

export default Home;
