import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Trips from "./Trips";
import Navbar from "./Navbar";
import Previous_trips from "./Previous_trips";
import Help from "./Help";
import Login from "./Login";
import Registrations from "./Registrations";



function Index(){
    return(
        <>
        <div>
            <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path={'/'} element={<Trips />} />
                <Route path={'/prev_trips'} element={<Previous_trips />}/>
                <Route path={'/help'} elment={<Help />}/>
                <Route path={'/customer_support'} element={<Help />}/>
                <Route path={'/login'} element={<Login />} />
                <Route path={'/reg'} element={<Registrations />} />
                
            </Routes>
            </BrowserRouter>
        </div>
        </>
    )
}

export default Index;