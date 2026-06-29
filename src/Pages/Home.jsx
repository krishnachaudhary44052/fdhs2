// import React, { useState } from "react";
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import HeroStats from '../components/HeroStats'
import Card from '../components/Card'
import Footer from '../components/Footer'
import ModernSlider from '../components/ModernSlider'
import TestimonialCard from '../components/TestimonialCard'
import VisionMission from "../components/VisionMission";
import CoreEcosystem from "../components/CoreEcosystem";
import WhyPartnerFDHS from "../components/WhyPartnerFDHS";
import NewsSection from "../components/NewsSection";
import './Home.css'

export default function Home() {
    // const testimonials = [
    //     {
    //         image: "/Images/user1.jpg",
    //         name: "Rohit Kumar",
    //         role: "Software Engineer",
    //         review:
    //             "This platform transformed my learning experience. Highly recommended!",
    //     },
    //     {
    //         image: "/Images/user2.jpg",
    //         name: "Anjali Verma",
    //         role: "UI/UX Designer",
    //         review:
    //             "Amazing service with great support. The UI is clean and modern.",
    //     },
    //     {
    //         image: "/Images/user3.jpg",
    //         name: "Amit Singh",
    //         role: "Developer",
    //         review:
    //             "Loved the simplicity and ease of use. Premium quality!",
    //     },
    // ];
    // const [index, setIndex] = useState(0);

    // const goToSlide = (i) => {
    //     setIndex(i);
    // };


    return (

        <>
            <Header />
            <HeroSection />
            <AboutSection />
            
            <NewsSection />
            {/* <CoreEcosystem /> */}
            {/* <WhyPartnerFDHS /> */}
            {/* <HeroStats /> */}
            <div className="carddiv">
                <Card
                    image="/Images/tuhutu_bliss.png"
                    title="TUHITU BLISS"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/tuhituOne.png"
                    title="TUHITU – OneLife Circle"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/dietin.png"
                    title="DIETIN"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/cloudicu.png"
                    title="SEVAMED"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/cloudicu.png"
                    title="Doctor Sahib"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/cloudicu.png"
                    title="SEyRAYA"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/cloudicu.png"
                    title="CLOUD ICU"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/physiovera.png"
                    title="PHYSIOVERA"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />

                <Card
                    image="/Images/medumass.png"
                    title="MEDUMASS"
                    desc=""
                    bgColor="#ffffff"
                    textColor="#ffffff"
                />
            </div>
            {/* <ModernSlider /> */}
            <div className="ts-wrapper">
                {/* <div
                    className="ts-slider"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {testimonials.map((t, i) => (
                        <div key={i} className="ts-slide">
                            <TestimonialCard
                                image={t.image}
                                name={t.name}
                                role={t.role}
                                review={t.review}
                            />
                            <TestimonialCard
                                image={t.image}
                                name={t.name}
                                role={t.role}
                                review={t.review}
                            />
                            <TestimonialCard
                                image={t.image}
                                name={t.name}
                                role={t.role}
                                review={t.review}
                            />
                        </div>
                        
                    ))}
                </div> */}

                {/* Dots */}
                {/* <div className="ts-dots">
                    {testimonials.map((_, i) => (
                        <div
                            key={i}
                            className={`ts-dot ${index === i ? "active" : ""}`}
                            onClick={() => goToSlide(i)}
                        ></div>
                    ))}
                </div> */}
            </div>
            <Footer />
        </>
    )
}