import React from "react";
import Children from "../Assets/student.png";
import { AiFillStar } from "react-icons/ai";

const Testimonial = () => {
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Testimonial</p>
        <h1 className="primary-heading">What They Are Saying</h1>
        <p className="primary-text">
          At Navyasree Speech Therapy & Child Development Center,
          we are proud of the positive impact our therapies have on children and families.
        </p>
      </div>
      <div className="testimonial-section-bottom student-img">
        <img src={Children} alt="" />
        <p>
          "Our son has made incredible progress since starting therapy at Navyasree. The team is so dedicated and patient,
          and we’ve seen improvements in his communication,confidence, and behavior. We’re truly grateful for all the support they’ve provided."
        </p>
        <div className="testimonials-stars-container">
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
          <AiFillStar />
        </div>
        <h2>Krishna</h2>
      </div>
    </div>
  );
};

export default Testimonial;
