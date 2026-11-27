import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../assets/Style/cont2.css";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

import tank1 from '../assets/Image/t1.png';
import tank2 from '../assets/Image/t2.png';
import tank3 from '../assets/Image/t3.png';
import tank4 from '../assets/Image/t4.png';
import tank5 from '../assets/Image/t5.png';

import motar from '../assets/Image/fishmotar.png';
import light from '../assets/Image/fishlight.png';
import food from '../assets/Image/fishfood.png';


function Cont2(){

    // Start AOS when page loads
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true
        });
    }, []);

    // All 8 products in one list (change name / rate here)
    const products = [
        { img: tank1, name: "Fish Tank", rate: "₹2,499" },
        { img: tank2, name: "Fish Tank", rate: "₹3,299" },
        { img: tank3, name: "Fish Tank", rate: "₹4,199" },
        { img: tank4, name: "Fish Tank", rate: "₹5,499" },
        { img: tank5, name: "Fish Tank", rate: "₹6,999" },
        { img: motar, name: "Fish Motor", rate: "₹799" },
        { img: food, name: "Fish Food", rate: "₹199" },
        { img: light, name: "Tank Light", rate: "₹599" }
    ];

    return(<>
    <section className="cont2">

        {/* Heading */}
        <h2 className="cont2-heading" data-aos="fade-up">
            New <span>Products</span>
        </h2>
        <div className="cont2-line"></div>

        {/* 8 cards - 4 in each row */}
        <div className="product-grid">

            {products.map((item, index) => (
                <div
                    className="product-card"
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={(index % 4) * 100}
                >
                    {/* Image box - image zooms on hover */}
                    <div className="product-img-box">
                        <img src={item.img} alt={item.name} className="product-img" />
                    </div>

                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-rate">Rate : {item.rate}</p>

                    <button className="product-btn">Add to Cart</button>
                </div>
            ))}

        </div>

    </section>
    </>);
}
export default Cont2;