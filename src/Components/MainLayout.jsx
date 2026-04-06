import React from 'react';
import Navber from './Navber/Navber';
import { Outlet } from 'react-router';
import Hero from './Home/Hero';
import Home from './Home/Home';
import AllBooks from './Home/AllBooks';

const MainLayout = () => {
    return (
        <div>
            <Navber/>
            <Outlet/>
            <AllBooks/>
        </div>
    );
};

export default MainLayout;