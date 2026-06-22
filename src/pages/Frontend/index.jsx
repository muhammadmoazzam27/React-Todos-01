import { Route, Routes } from "react-router-dom";

import Hero from "./Hero/hero";
import Home from "./Home/home";
import About from "./About/about";
import Contact from "./Contact/contact";
import Services from "./Services/service";

import Navbar from "../../components/Header/Navbar";
// import Copyright from "../../components/Footer/Copyright";
import Footer from "../../components/Footer";



const Frontend = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="home" element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route path="services" element={<Services />} />
            </Routes>
            <Footer />
            {/* <Copyright /> */}
        </>
    )
}

export default Frontend