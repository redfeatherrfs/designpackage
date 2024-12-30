import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import Privacypolicy from '../components/PrivacyPolicy';
import { Helmet } from 'react-helmet';
import Footer from '../components/Footer';


const About = () => {
    return (
        <div>
            <Helmet>
                <title>Privacy Policy - Design Packaging</title>
                <meta name="description" content="We prioritize your online privacy while delivering a valuable and enjoyable design and packaging experience." />
                <link rel="canonical" href="https://dsgnpackaging.com/privacy-policy" />
            </Helmet>

            <HeaderSection />
            <Privacypolicy />
            <Footer />

        </div>
    );
};

export default About;
