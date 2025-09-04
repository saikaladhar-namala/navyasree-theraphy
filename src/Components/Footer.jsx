import React from "react";
import { BsTwitter } from "react-icons/bs";
import { SiLinkedin } from "react-icons/si";
import { BsYoutube } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      {/* Footer Section One */}
      <div className="footer-section-one">
        <div>
          <span className="main-footer-title-text">
            Navyasree Speech Therapy & Child Development Center
          </span>
        </div>

        {/* Social Media Icons */}
        <div className="footer-icons">
          <BsTwitter />
          <SiLinkedin />
          <BsYoutube />
          <FaFacebookF />
        </div>

        {/* Footer Info and Trademark */}
        <div>
          <h4 className="trademark-title">
            © Navyasree Speech Therapy & Child Development Center. <br />
            Behind Chennai Shopping Mall, opposite CPI Party Office,<br />
            Balasamudram, Hanamkonda, Telangana 506001. <br />
            <br />
            <span>All Rights Reserved.</span>
          </h4>

          <p className="love-india">Made with L❤️VE in India</p>

          <h5 className="developer-name">
            Developed by /Saikaladhar
            <a
              href="https://www.linkedin.com/in/sai-kaladhar-namala-1415771a6/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiLinkedin
                style={{ color: "#0077b5", fontSize: "15px", marginLeft: "8px" }}
              />
            </a>
          </h5>
        </div>
      </div>

      {/* Footer Section Two */}
      <div className="footer-section-two">
        {/* Footer Links */}
        <div className="footer-section-columns">
          <span>Quality</span>
          <span>Help</span>
          <span>Share</span>
          <span>Careers</span>
          <span>Testimonials</span>
          <span>Work</span>
        </div>

        {/* Contact Information */}
        <div className="footer-section-columns">
          <span className="contact-text">Contact Details</span>
          <span>+91-9550889188</span>
          <span>+91-7093882001</span>
          <span>srikanth.k@gmail.com</span>
          <span>raju.d@gmail.com</span>
        </div>

        {/* Footer Legal Links */}
        <div className="footer-section-columns">
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
