import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import BannerSec from '../components/BannerSection';
import LogoSection from '../components/logos';
import ServicesSlider from '../components/Serviceslider';
import ProductPackagingSec from '../components/ProductPackagingSec';
import bannerimg from "../images/Home/bg1232.png";
import Footer from '../components/Footer';




const Home = () => {
    return (
        <>
            <HeaderSection />
            <BannerSec
                bgImg={bannerimg}
                heading={(<>Highest Quality Design<br />and Printing Services</>)}
                description="Transform your brand with our top-tier design and printing services.
                            With captivating visuals and flawless printing, we provide outstanding
                            results that will make a memorable impact."
                textColor='white'
            />
            <LogoSection />
            <ServicesSlider />
            <ProductPackagingSec />






        </>
    );
};

export default Home;
