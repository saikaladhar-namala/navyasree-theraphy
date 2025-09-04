import React from "react";
import SpeechTherapyImage from "../Assets/SpeechTherapyImage.png";
import AutismTherapyImage from "../Assets/AutismTherapyImage.png";
import BehavioralTherapyImage from "../Assets/BehavioralTherapyImage.png";

const Work = () => {
  const workInfoData = [
    {
      image: SpeechTherapyImage,
      title: "Speech Therapy",
      text: "Our expert speech therapists help children improve their communication skills, including speech, language, and social communication, to enhance their ability to express themselves confidently.",
    },
    {
      image: AutismTherapyImage,
      title: "Autism Therapy",
      text: "We provide tailored autism therapy to support children on the autism spectrum, focusing on improving communication, social interactions, and adaptive skills to thrive in everyday life.",
    },
    {
      image: BehavioralTherapyImage,
      title: "Behavioral Therapy",
      text: "Our behavioral therapy services help children manage their behavior, improve social interactions, and develop essential skills to build positive habits and cope with challenges effectively.",
    },
  ];
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How We Support Your Child</h1>
        <p className="primary-text">
          Our team of professionals works closely with families to ensure the best outcomes,
          focusing on enhancing communication, behavior, and social skills.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
