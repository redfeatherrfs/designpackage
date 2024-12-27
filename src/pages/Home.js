import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import BannerSec from '../components/BannerSection';
import LogoSection from '../components/logos';
import ServicesSlider from '../components/Serviceslider';
import ProductPackagingSec from '../components/ProductPackagingSec';



const Home = () => {
    return (
        <>
                   <HeaderSection/>
                   <BannerSec/>
                   <LogoSection />
                   <ServicesSlider/>
                   <ProductPackagingSec/>






        </>
    );
};

export default Home;
