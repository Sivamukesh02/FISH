import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/footer.css";

// Icons (run: npm install react-icons)
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaLocationDot, FaPhone, FaEnvelope, FaClock } from "react-icons/fa6";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

import fishhero2 from '../assets/Image/fish2.png';

function Footer(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    return(<>
    <footer className="footer">

        {/* Fish image - pops out from the top of the footer */}
        <img src={fishhero2} alt="fish" className="footer-fish" />

        {/* One AOS for the whole grid, so all 4 columns show together */}
        <div
            className="footer-grid"
            data-aos="fade-up"
            data-aos-offset="0"
            data-aos-anchor-placement="top-bottom"
        >

            {/* Column 1 - About */}
            <div className="footer-col">
                <h2 className="footer-logo">
                    FISH<span>AURA</span>
                </h2>
                <p className="footer-text">
                    Healthy and colourful aquarium fish for your
                    home. Bring the aura of the ocean to your space.
                </p>

                <div className="footer-social">
                    <a href="#" className="social-icon"><FaFacebookF /></a>
                    <a href="#" className="social-icon"><FaInstagram /></a>
                    <a href="#" className="social-icon"><FaTwitter /></a>
                    <a href="#" className="social-icon"><FaYoutube /></a>
                </div>
            </div>

            {/* Column 2 - Quick links */}
            <div className="footer-col">
                <h3 className="footer-heading">Quick Links</h3>
                <ul className="footer-list">
                    <li><NavLink to="/" className="footer-link">Home</NavLink></li>
                    <li><NavLink to="/about" className="footer-link">About</NavLink></li>
                    <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
                    <li><NavLink to="/products" className="footer-link">Products</NavLink></li>
                </ul>
            </div>

            {/* Column 3 - Items (5 products) */}
            <div className="footer-col">
                <h3 className="footer-heading">Items</h3>
                <ul className="footer-list">
                    <li><NavLink to="/products" className="footer-link">Betta Fish</NavLink></li>
                    <li><NavLink to="/products" className="footer-link">Guppy</NavLink></li>
                    <li><NavLink to="/products" className="footer-link">Koi Fish</NavLink></li>
                    <li><NavLink to="/products" className="footer-link">Goldfish</NavLink></li>
                    <li><NavLink to="/products" className="footer-link">Angelfish</NavLink></li>
                </ul>
            </div>

            {/* Column 4 - Contact */}
            <div className="footer-col">
                <h3 className="footer-heading">Contact Us</h3>
                <ul className="footer-list">
                    <li className="footer-info">
                        <FaLocationDot className="info-icon" />
                        <span>12, Lake Road, Madurai</span>
                    </li>
                    <li className="footer-info">
                        <FaPhone className="info-icon" />
                        <span>+91 98765 43210</span>
                    </li>
                    <li className="footer-info">
                        <FaEnvelope className="info-icon" />
                        <span>hello@fishaura.com</span>
                    </li>
                    <li className="footer-info">
                        <FaClock className="info-icon" />
                        <span>Mon - Sun : 9am - 9pm</span>
                    </li>
                </ul>
            </div>

        </div>

        {/* Bottom line */}
        <div className="footer-bottom">
            <p>© 2026 FISHAURA. All rights reserved.</p>
        </div>

    </footer>
    </>);
}
export default Footer;