import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";

function Login(){
  const dispatch = useDispatch()

  const nav=useNavigate();

  localStorage.clear()
  

  // const Userlogin = (e) =>{
  //   e.preventDefault();
  //   console.log(Userlogin)
  //   nav('/trip')
  //   dispatch({type:'USER'}) // once click on login button it will go to the trips page
  //   dispatch({type:'RM_ADMIN'}) // when RM_ADMIN in the trips page navbar will be add
   
    
  // }

  const [user_details, setdetails] = useState()

  useEffect(()=>{
    localStorage.clear()
    dispatch({type: 'RM_USER'})
    // localStorage.clear() // after clicking log out buttion it will go to the login page without Nav bar
    axios.get('https://travelagency-57a80-default-rtdb.firebaseio.com/users.json').then(r1=>{
      //console.log(r1.data)
      setdetails(r1.data)
    })
  },[])


  const [login, setlogin] = useState({
    Email: '',
    Password: '',
  })

console.log('user :', user_details)

// for(let x of Object.keys(user_details) ){
//   if(user_details[x].Email == login.Email){
//     if(user_details[x].Password == login.Password){

//     }
//   }
// }


  const Userlogin = (e) =>{
    e.preventDefault();
    for(let x of Object.keys(user_details) ){
      if(user_details[x].Email == login.Email){
        if(user_details[x].Password == login.Password){
          localStorage.setItem('user_status', true)
          localStorage.setItem('user_Name', user_details[x].Name)
          localStorage.setItem('user_mobile', user_details[x].Mobile)
           nav('/trip')
          dispatch({type:'USER'}) 
          dispatch({type:'RM_ADMIN'}) 

      }
    }
  }
    
  }




    return(
        <>
        <div className="col-6 offset-3">
            <center><h2><b> User Login </b></h2></center>

            <form onSubmit={Userlogin}>
                <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Email</label>
                <input type="text" name="Email" onChange={(e)=>setlogin({...login,[e.target.name]: e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
              </div>
              <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Password</label>
                <input type="text" name="Password" onChange={(e)=>setlogin({...login,[e.target.name]: e.target.value})}  class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
              </div>

              <div className="text-center">
              <button type="submit" class="btn btn-primary">Submit</button>
              </div>
              <div className="text-center">
                <p>If you Don't have an account Register<a href="/reg">Here</a></p>
                <a href="/admin">Go To Admin Login</a>
              
              </div>
  

            </form>

            
        </div>
            
            </>
    )
}

export default Login;