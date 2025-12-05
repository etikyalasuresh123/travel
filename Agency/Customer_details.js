import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import axios from "axios";


function Customer_details(){

    const [C_details, setCustomer] = useState([])

    useEffect(()=>{
        
    axios.get('https://travelagency-57a80-default-rtdb.firebaseio.com/users.json').then(r1=>{
      //console.log(r1.data)
      setCustomer(r1.data)
    })
    },[])

    let All_customers=[]


    //console.log(Object.keys(C_details))
    for (let x of Object.keys(C_details)){
        //console.log(C_details[x])
        console.log(C_details[x].Name)
        console.log(C_details[x].Email)
        console.log(C_details[x].Password)
        console.log(C_details[x].Mobile)

        All_customers.push({
            'Name': C_details[x].Name,
            'Mobile': C_details[x].Mobile,
            'Password': C_details[x].Password,
            'Email': C_details[x].Email
        })
       
    }


    return(
        <>
         <div className= "container mt-5">
            <center><u><h5><b>Customer_details</b></h5></u></center>
            <table class="table">
                <thead>
                    <tr>
                    <th scope="col">ID</th>
                    <th scope="col">User Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Mobile</th>
                    <th scope="col">Password</th>
                   
                    </tr>
                </thead>
            <tbody>
                {All_customers.map((x, index)=> <tr>
                    <th scope="row">{index+1}</th>
                    <td>{x.Name}</td>
                    <td>{x.Email}</td>
                    <td>{x.Mobile}</td>
                    <td>{x.Password}</td>
                    
                    

                </tr>
               )}
                
            
            </tbody>
            </table>
        </div>
        
        </>
    )
}

export default Customer_details;