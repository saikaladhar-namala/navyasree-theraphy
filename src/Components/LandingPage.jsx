import React from 'react'
import Testimonial from './Testimonial';
import Contact from './Contact';
import Footer from './Footer';
import Home from './Home';
import About from './About';
import Work from './Work';


const LandingPage = () => {
    return (
        <>
            <Home />
            <About />
            <Work />
            <Testimonial />
            <Contact />
            <Footer />
        </>
    )
}

export default LandingPage