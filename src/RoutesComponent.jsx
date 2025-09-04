import React from 'react';
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Components/LandingPage';
import Home from './Components/Home';
import About from './Components/About';
import Work from './Components/Work';
import Testimonial from './Components/Testimonial';
import Contact from './Components/Contact';
import LoginPage from './Components/Adminservices/LoginPage';
import { StudentRegistration } from './Components/Adminservices/StudentRegistration';
import StaffReport from './Components/Adminservices/StaffReport';
import Donation from './Components/PublicServices/Donation';

const RoutesComponent = () => {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/testimonial" element={<Testimonial />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/studentregistration" element={<StudentRegistration />} />
            <Route path="/StaffReport" element={<StaffReport />} />

            {/* Public Services */}
            <Route path="/donation" element={<Donation />} />



        </Routes>
    );
};

export default RoutesComponent;
