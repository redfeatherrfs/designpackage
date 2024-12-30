import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import Privacypolicy from '../components/PrivacyPolicy';
import Footer from '../components/Footer';


const About = () => {
    return (
        <div>
            <HeaderSection/>
           <Privacypolicy/>
           <Footer />

        </div>
    );
};

export default About;
