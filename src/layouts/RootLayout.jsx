
import React from 'react';
import Navbar from '../Pages/Banner/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Pages/Banner/Footer/Footer';

const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayout;