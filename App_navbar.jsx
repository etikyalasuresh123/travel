import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function App_navbar(){

    const user_login = useSelector(state=> state.user_login)
    console.log(user_login)
     const admin_login = useSelector(state=> state.admin_login)
    console.log(user_login)

    const user_status = localStorage.getItem('user_status')
    const Admin_status = localStorage.getItem('Admin_status')


    return(
        <>
            
       {user_status ?  <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">
                    <Link class="navbar-brand" to={'/'}>Travel Agnency</Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <Link class="nav-link active" aria-current="page" to={'/trip'}>Trips</Link>
                        </li>
                        <li class="nav-item">
                        <Link class="nav-link active" aria-current="page" to={'/prev_trips'}>Previous Trips</Link>
                        </li>
                    
                        <li class="nav-item">
                        <Link class="nav-link active" aria-current="page" to={'/customer_support'}>Help</Link>
                        </li>
                        
                    </ul>
                    <form class="d-flex">
                        
                        <Link class="btn btn-outline-danger" to={'/'} type="submit">Logout</Link>
                    </form>
                    </div>
                </div>
        </nav> : Admin_status ?  <nav class="navbar navbar-expand-lg navbar-light bg-light">
          <div class="container-fluid">
            <Link class="navbar-brand" to={'/add_trips'}>Admin List</Link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                  <Link class="nav-link active" aria-current="page" to={'/add_trips'}>Add Trips</Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link active" aria-current="page" to={'/trip_details'}>Trip details</Link>
                </li>
               
                 <li class="nav-item">
                  <Link class="nav-link active" aria-current="page" to={'/customer_details'}>Customer Details</Link>
                </li>
                
                <li class="nav-item">
                  <Link class="nav-link active" aria-current="page" to={'/booking_details'}>Booking Details</Link>
                </li>
                
                
              </ul>
              <form class="d-flex">
                
                <Link class="btn btn-outline-danger" to={'/admin'} type="submit">Logout</Link>
              </form>
            </div>
          </div>
        </nav> : null }


        </>
    )
}


export default App_navbar;