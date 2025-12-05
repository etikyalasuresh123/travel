import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";


function Adminlog(){

    const dispatch = useDispatch()

    const nav = useNavigate()

    const [Admin, setadmin] = useState({
        Admin_user:'',
        Admin_password:'',

    })

    const Adminlogin = (e) =>{
        e.preventDefault();
        console.log(Adminlogin)
        if(String(Admin.Admin_user)==='ADMIN' && String(Admin.Admin_password)==='ADMIN'){
            nav('/add_trips')
        localStorage.setItem('Admin_status',true)
        dispatch({type:'ADMIN'}) 
        dispatch({type:'RM_USER'}) 
       
            

        }
        // nav('/add_trips')
        // localStorage.setItem('Admin_status',true)
        // dispatch({type:'ADMIN'}) // once click on login button it will go to the trips page
        // dispatch({type:'RM_USER'}) // when RM_ADMIN in the trips page navbar will be add
       
        
      }
    
      useEffect(()=>{
        localStorage.clear()
        dispatch({type: 'RM_ADMIN'}) // after clicking log out buttion it will go to the login page without Nav bar
      })

    return(
        <>
        <div className="col-6 offset-3">
            <center><h2><b>Admin Login</b></h2></center>
            <form onSubmit={Adminlogin}>
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Name</label>
                <input type="text" name="Admin_user" onChange={(e)=>setadmin({...Admin,[e.target.name]:e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
            </div>
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Password</label>
                <input type="text" name="Admin_password" onChange={(e)=>setadmin({...Admin,[e.target.name]:e.target.value})}  class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
            </div>
            

            <div className="text-center">
                <button type="submit" class="btn btn-primary">Submit</button>
            </div>
             <div className="text-center">
                
                <a href="/">Go To User Login</a>
            
            </div>
  
            </form>

            
        </div>
        
        </>
    )
}

export default Adminlog;