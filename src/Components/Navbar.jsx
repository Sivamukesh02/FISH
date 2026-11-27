import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/navbar.css";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

function Navbar(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    // This function gives "active" class to the clicked link
    const setClass = ({ isActive }) => {
        return isActive ? "nav-link active" : "nav-link";
    };

    return(<>
    <nav className="navbar">

        {/* Logo */}
        <div className="logo" data-aos="fade-down">
            FISH<span>AURA</span>
        </div>

        {/* Menu links */}
        <ul className="nav-menu">
            <li data-aos="fade-down" data-aos-delay="100">
                <NavLink to="/" end className={setClass}>Home</NavLink>
            </li>
            <li data-aos="fade-down" data-aos-delay="200">
                <NavLink to="/about" className={setClass}>About</NavLink>
            </li>
            <li data-aos="fade-down" data-aos-delay="300">
                <NavLink to="/contact" className={setClass}>Contact</NavLink>
            </li>
            <li data-aos="fade-down" data-aos-delay="400">
                <NavLink to="/products" className={setClass}>Products</NavLink>
            </li>
        </ul>

    </nav>
    </>);
}
export default Navbar;