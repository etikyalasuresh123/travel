import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Adminlog from "./Adminlog";
import Add_trips from "./Add_trips";
import Trip_details from "./Trip_details";
import Customer_details from "./Customer_details";
import Booking_details from "./Booking_details";
import Navbar from "./Navbar";

function Index(){
    return(
        <>
        <div>
            <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path={'/admin'} element={<Adminlog />} />
                <Route path={'/add_trips'} element={<Add_trips />}  />
                <Route path={'/trip_details'} element={<Trip_details /> }  />
                <Route path={'/customer_details'} element={<Customer_details /> }  />
                <Route path={'/booking_details'} element={<Booking_details /> }  />
            </Routes>
            </BrowserRouter>
        </div>
        </>
    )
}

export default Index;