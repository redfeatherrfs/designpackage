import React from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/Header';
import Privacypolicy from '../components/PrivacyPolicy';


const About = () => {
    return (
        <div>
            <HeaderSection/>
           <Privacypolicy/>
        </div>
    );
};

export default About;
