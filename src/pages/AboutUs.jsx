import '../aboutUs.scss'

import bannerImg from '../images/About Us/banner.png'
import customPrintingImg from '../images/About Us/custom-printed-packaging-solution.png'

import HeaderSection from '../components/Header';
import BannerSec from '../components/BannerSection';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="about-us-page">
            <HeaderSection />

            <BannerSec
                bgImg={bannerImg}
                heading={(<>One destination for<br />custom packaging</>)}
                description="Order personalized, high-quality custom printed packaging and branded boxes your customers will love all-in-one place."
            />

            {/* Designed for businesses section */}
            <section className="designed-for-businesses-section py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <img src={customPrintingImg} alt="Not sure what you want? Our experts can help." className="img-fluid" />
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex h-100 align-items-center">
                                <div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
