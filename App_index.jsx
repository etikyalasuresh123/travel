import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Trips from "./User/Trips";
import Previous_trips from "./User/Previous_trips";
import Help from "./User/Help";
import Login from "./User/Login";
import Registrations from "./User/Registrations";
import Booking from "./User/Booking";

//admin details

import Adminlog from "./Agency/Adminlog";
import Add_trips from "./Agency/Add_trips";
import Trip_details from "./Agency/Trip_details";
import Customer_details from "./Agency/Customer_details";
import Booking_details from "./Agency/Booking_details";
import App_navbar from "./App_navbar";




function App_index(){
    return(
        <>
        <div>

            <BrowserRouter>
            <App_navbar />
            <Routes>
                 <Route path={'/trip'} element={<Trips />} />
                <Route path={'/prev_trips'} element={<Previous_trips />}/>
                {/*<Route path={'/help'} elment={<Help />}/>*/}
                <Route path={'/customer_support'} element={<Help />}/>
                <Route path={'/'} element={<Login />} />
                <Route path={'/reg'} element={<Registrations />} />
                <Route path={'/booking'} element={<Booking></Booking>} />


                {/*admin details*/}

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

export default App_index;