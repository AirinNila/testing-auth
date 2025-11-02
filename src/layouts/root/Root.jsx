import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import ShowroomApplicationForm from "../../Client/page/Terms/ShowroomApplicationForm";
// import { useState } from "react";

const Root = () => {

    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <ShowroomApplicationForm></ShowroomApplicationForm>
            <Footer></Footer>
        </div>
    );
};

export default Root;