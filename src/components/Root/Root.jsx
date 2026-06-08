import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
import Sidbar from "../Sidbar/Sidbar.jsx";
import "./Root.css";
// import Users from "../Users/Users.jsx";

const Root = () => {
  return (
    <div>
      <Header />
      <div className="root-main">
        <Sidbar />
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Root;
