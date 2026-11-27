import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/about.css";

// Icons (react-icons already installed)
import { FaCheckCircle } from "react-icons/fa";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";
import fishhero2 from '../assets/Image/fish2.png';

import aboutfish from '../assets/Image/abofish.png';

function Abo(){

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
    <section className="about">

        {/* Blue and black panel on the right side (left side half round) */}
        <div className="about-panel"></div>

        {/* Big fish - comes out of the panel */}
        <div className="about-fish-box" data-aos="zoom-in" data-aos-delay="200">
            <img src={aboutfish} alt="betta fish" className="about-fish" />
        </div>

        {/* Left side content */}
        <div className="about-content" data-aos="fade-right">

            <p className="about-tag">WHO WE ARE</p>

            <h2 className="about-heading">
                About <span>FISHAURA</span>
            </h2>
            <div className="about-line"></div>

            <p className="about-text">
                FISHAURA is a trusted aquarium fish shop where every
                fish is chosen with care. We bring healthy, colourful
                fish, tanks and accessories to all fish lovers.
            </p>

            <p className="about-text">
                Our team guides you from choosing your first betta to
                setting up a full aquarium, so your fish stay happy
                and healthy for a long time.
            </p>

            {/* Check list */}
            <ul className="about-list">
                <li>
                    <FaCheckCircle className="about-check" />
                    <span>Healthy and tested fish</span>
                </li>
                <li>
                    <FaCheckCircle className="about-check" />
                    <span>Tanks, motors, lights and food</span>
                </li>
                <li>
                    <FaCheckCircle className="about-check" />
                    <span>Friendly expert support</span>
                </li>
            </ul>

            {/* Numbers */}
            <div className="about-stats">
                <div className="stat-box">
                    <h3 className="stat-number">10+</h3>
                    <p className="stat-label">Years</p>
                </div>
                <div className="stat-box">
                    <h3 className="stat-number">5K+</h3>
                    <p className="stat-label">Customers</p>
                </div>
                <div className="stat-box">
                    <h3 className="stat-number">100+</h3>
                    <p className="stat-label">Fish Types</p>
                </div>
            </div>

            <NavLink to="/products" className="about-btn">Shop Now</NavLink>

        </div>

    </section>
    </>);
}
export default Abo;