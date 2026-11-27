import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/cont1.css";

// Icons (react-icons already installed)
import { FaTruck, FaShieldAlt, FaWater, FaHeadset } from "react-icons/fa";
import { FaFish, FaTint, FaUtensils } from "react-icons/fa";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

function Cont1(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
    <section className="cont1">

        {/* Main heading */}
        <h2 className="cont1-heading" data-aos="fade-up">
            Our <span>Services</span>
        </h2>
        <div className="heading-line"></div>

        {/* 4 services with line between each */}
        <div className="service-row" data-aos="fade-up" data-aos-offset="0">

            <div className="service-box">
                <FaTruck className="service-icon" />
                <h3 className="service-title">Live Fish Delivery</h3>
                <p className="service-text">
                    Safe oxygen packing and fast delivery
                    to your doorstep.
                </p>
            </div>

            <div className="service-box">
                <FaShieldAlt className="service-icon" />
                <h3 className="service-title">Health Guarantee</h3>
                <p className="service-text">
                    Every fish is checked by experts
                    before it leaves our shop.
                </p>
            </div>

            <div className="service-box">
                <FaWater className="service-icon" />
                <h3 className="service-title">Tank Setup</h3>
                <p className="service-text">
                    We design and fix your aquarium
                    at your home or office.
                </p>
            </div>

            <div className="service-box">
                <FaHeadset className="service-icon" />
                <h3 className="service-title">24/7 Support</h3>
                <p className="service-text">
                    Call or message us any time for
                    fish care help.
                </p>
            </div>

        </div>

        {/* Second heading */}
        <h2 className="cont1-heading card-heading" data-aos="fade-up">
            Fish Care <span>Tips</span>
        </h2>
        <div className="heading-line"></div>

        {/* 3 rectangle cards */}
        <div className="card-row" data-aos="fade-up" data-aos-offset="0">

            <div className="tip-card">
                <FaFish className="tip-icon" />
                <h3 className="tip-title">Choosing Fish</h3>
                <p className="tip-text">
                    Pick fish that live well together.
                    Check bright eyes, clean fins and
                    active swimming before you buy.
                </p>
                <NavLink to="/products" className="tip-btn">Learn More</NavLink>
            </div>

            <div className="tip-card">
                <FaTint className="tip-icon" />
                <h3 className="tip-title">Clean Water</h3>
                <p className="tip-text">
                    Change 25% of the tank water every
                    week and use a good filter to keep
                    your fish healthy.
                </p>
                <NavLink to="/products" className="tip-btn">Learn More</NavLink>
            </div>

            <div className="tip-card">
                <FaUtensils className="tip-icon" />
                <h3 className="tip-title">Right Feeding</h3>
                <p className="tip-text">
                    Feed small food two times a day.
                    Extra food makes the water dirty
                    and makes fish sick.
                </p>
                <NavLink to="/products" className="tip-btn">Learn More</NavLink>
            </div>

        </div>

    </section>
    </>);
}
export default Cont1;