import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/cont3.css";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

function Cont3(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
    <section className="cont3">

        {/* Rounded box with margin and padding */}
        <div className="cont3-box" data-aos="fade-up">

            {/* Round glow shapes for background look */}
            <div className="glow glow-one"></div>
            <div className="glow glow-two"></div>

            {/* Slogan */}
            <p className="cont3-slogan">FRESH . HEALTHY . COLOURFUL</p>

            {/* Heading */}
            <h2 className="cont3-heading">
                Bring Your Aquarium <span>To Life</span>
            </h2>

            {/* Content */}
            <p className="cont3-text">
                Choose from our healthy bettas, guppies, koi and more.
                Add the right tank, light and food, and enjoy a
                beautiful underwater world at your home.
            </p>

            {/* Button */}
            <NavLink to="/products" className="cont3-btn">Shop Now</NavLink>

        </div>

    </section>
    </>);
}
export default Cont3;