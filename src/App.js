import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import BlogsPage from './pages/Blogs';
import BlogPage from './pages/Blog';
import About from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import ThankYouPage from './pages/ThankYou';
import Services from './pages/Services';


// ScrollToTop Component
const ScrollToTop = () => {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0); // Scrolls to the top of the page
    }, [location]);

    return null;
};

const App = () => {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<About />} />
                <Route path="/blogs" element={<BlogsPage />} />
                <Route path="/:slug" element={<BlogPage />} />
                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/thank-you" element={<ThankYouPage />} />
                <Route path="/services" element={<Services />} />
            </Routes>
        </Router>
    );
};

export default App;
