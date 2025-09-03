import React from "react";
import Footer from "./Footer";
import HomePageAnimation from "./HomePageAnimation";
import LandingSlider from "./LandingSlider";
import NavBar from "./NavBar";
import Testimonials from "./Testimonials";

import Products from "./Products";
import PackageShow from "../Component/PackageShow";
import PackageCard from "../Component/PackageShow";
import VeganMeaning from "./VeganMeaning";
import TextSlider from "./TextSlider";

const LandingPage = () => {
    return (
        <div className="  flex flex-col gap-4">
            {/* <NavBar /> */}
            <div className=" mt-[4.4rem]">
                <LandingSlider />
                {/* <PackageCard/> */}
                <VeganMeaning />
                <TextSlider />
                <Products />
                {/* <HomePageAnimation /> */}
                <Testimonials />
                {/* <Footer /> */}
            </div>
        </div>
    );
};

export default LandingPage;
