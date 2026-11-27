import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/hero.css";

// AOS animation (run: npm install aos)
import AOS from "aos";
import "aos/dist/aos.css";

import tank from '../assets/Image/fishtank2.png';
import fishhero2 from '../assets/Image/fish2.png';
import fishhero from '../assets/Image/fish.png';
import leaf from '../assets/Image/leaf.png';

function Hero(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
    <section className="hero">

        {/* Tank image covers the full hero */}
        <img src={tank} alt="fish tank" className="hero-tank" />

        {/* Leaf on the top right corner of the tank */}
        <img src={leaf} alt="leaf" className="hero-leaf" />

        {/* Content is placed inside the tank */}
        <div className="hero-content">

            {/* Left side text */}
            <div className="hero-text" data-aos="fade-right">
                <p className="hero-tag">Buy4 and Get2 Fish(Offer%)</p>
                <p className="hero-tag">Today only</p>
                <h1 className="hero-title">
                    DIVE INTO
                    <span className="hero-outline">THE AURA</span>
                </h1>

                <p className="hero-desc">
                    Healthy betta, guppy, koi and exotic fish
                    for your home tank. Bring colour and life
                    to your space.
                </p>

                <div className="hero-buttons">
                    <NavLink to="/products" className="btn-fill">Shop Now</NavLink>
                    <NavLink to="/about" className="btn-line">Explore Fish</NavLink>
                </div>
            </div>

            {/* Right side fish */}
            <div className="hero-fish" data-aos="zoom-in" data-aos-delay="300">
                <img src={fishhero} alt="betta fish" className="fish-img" />
            </div>

        </div>

    </section>
    </>);
}
export default Hero;