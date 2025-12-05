import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { useState, useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Trips(){

   const Trips = [
    {
        'Travels'   : "Sri krishna Travels",
        'Semi_info' :'AC / 2+1 sleeper',
        'Bus_no'    : 'TSB1234R',
        'Price'     : 500,
        'Start_time': '09:00 AM',
        'End_time' : '10:00PM',
        'Available_seats' : 65,

    },
    {
        'Travels'   : "Sri krishna Travels",
        'Semi_info' :'AC / 2+1 sleeper',
        'Bus_no'    : 'TNB2524BR',
        'Price'     : 400,
        'Start_time': '10:00 AM',
        'End_time' : '07:00PM',
        'Available_seats' : 54,

    },
    {
        'Travels'   : "Sri krishna Travels",
        'Semi_info' :'AC / 2+1 sleeper',
        'Bus_no'    : 'APD8893FN',
        'Price'     : 1000,
        'Start_time': '07:00 AM',
        'End_time' : '11:00PM',
        'Available_seats' : 100,

    }
   ]

   const dispatch=useDispatch();

   const nav = useNavigate()

   const [trips, Addtrips] = useState([])

    useEffect(()=>{
         axios.get('https://travelagency-57a80-default-rtdb.firebaseio.com/trips.json' ).then(r1=>{
        //console.log(r1.data);
        Addtrips(r1.data)
    })
        
    },[])


    let Available_trips=[]

    console.log("trips :",  trips)
    for(let x of Object.keys(trips)){
        //console.log(trips[x])
       // console.log({
        Available_trips.push({
            'Available_seats' : trips[x].Available_seats, 
            'Bus_type' : trips[x].Bus_type, 
            'Contact' : trips[x].Contact, 
            'From' : trips[x].From, 
            'From_Date_time' : trips[x].From_Date_time, 
            'Ticket_price' : trips[x].Ticket_price, 
            'To' : trips[x].To, 
            'To_Date_time' : trips[x].To_Date_time,
            'Travels_name':trips[x].Travels_name,
        
        })             
    }

        console.log('available_trips :', Available_trips);


        let [filter, addfilter] = useState({
            From:'',
            To: '',
        })

        var [finall_data, setfinall] = useState([])

        const changing = (e) =>{
            let From_value = document.querySelector('#From').value
            let To_value = document.querySelector('#To').value
            console.log(From_value, To_value)
            if(From_value!=='' & From_value!==''){
                let filter_trips=[]
                Available_trips.filter((x)=>{
                    if(String(x.From) === String(From_value) & String(x.To) === (To_value)){
                        console.log('From value :', x)
                        filter_trips.push(x)
                    }
                })
                console.log('status :', filter_trips)
                setfinall(filter_trips)
            }

        }
        console.log('finall :', finall_data)


        const trips_avl = (index) =>{
            console.log('select :', Available_trips[index])
            dispatch({type:'Available_seats', 'Available_seats': Available_trips[index].Available_seats})
            dispatch({type:'Bus_type', 'Bus_type': Available_trips[index].Bus_type})
            dispatch({type:'From', 'From': Available_trips[index].From})
            dispatch({type:'To', 'To': Available_trips[index].To})
            dispatch({type:'From_Date_time', 'From_Date_time': Available_trips[index].From_Date_time})
            dispatch({type:'To_Date_time', 'To_Date_time': Available_trips[index].To_Date_time})
            dispatch({type:'Ticket_price', 'Ticket_price': Available_trips[index].Ticket_price})
            dispatch({type:'Travels_name', 'Travels_name': Available_trips[index].Travels_name})
            //dispatch({type:'Trip_id', 'Trip_id': index+1})

            nav('/booking')
            
           

        }

        const filter_index = (index)=>{
            console.log('select :',finall_data[index])
            dispatch({type:'Available_seats', 'Available_seats': Available_trips[index].Available_seats})
            dispatch({type:'Bus_type', 'Bus_type': Available_trips[index].Bus_type})
            dispatch({type:'From', 'From': Available_trips[index].From})
            dispatch({type:'To', 'To': Available_trips[index].To})
            dispatch({type:'From_Date_time', 'From_Date_time': Available_trips[index].From_Date_time})
            dispatch({type:'To_Date_time', 'To_Date_time': Available_trips[index].To_Date_time})
            dispatch({type:'Ticket_price', 'Ticket_price': Available_trips[index].Ticket_price})
            dispatch({type:'Travels_name', 'Travels_name': Available_trips[index].Travels_name})
            //dispatch({type:'Trip_id', 'Trip_id': index+1})

            nav('/booking')

        }




    return(
        <>
        <div className="Container mt-3">
            <div class="mb-3">
                <div class="input-group">
                <span class="input-group-text">Filter here</span>

                <select name="From" id="From" onChange={changing} class="form-select form-select-lg mb-3" aria-label=".form-select-lg example">
                    <option selected>From</option>
                    <option value="HYD">HYD</option>
                    <option value="BANG">BANG</option>
                    <option value="TPT">TPT</option>
                </select>

                 <select name="To" id="To" onChange={changing} class="form-select form-select-lg mb-3" aria-label=".form-select-lg example">
                    <option selected>To</option>
                    <option value="HYD">HYD</option>
                    <option value="BANG">BANG</option>
                    <option value="TPT">TPT</option>
                </select>
   
                </div>
            </div>
            

        <div className="row">
            { finall_data.length==0 ? Available_trips.map((x, index)=> <div onClick={()=>trips_avl(index)} className="col-lg-4 col-md-4 col-sm-6 ">

            <div className="border border-1 rounded rounded-3 p-3 m-2 bg-light">

            <div className="d-flex justify-content-between">

                <span className="h4"><b>{x.Travels_name}</b><br/>
                <span className="h6"> {x.Bus_type}</span>
                </span>
                <span>{x.Ticket_price}</span>
            </div>

            <div className="d-flex justify-content-between">

                {/*<span>{x.From_Date_time?.split('T')[0]} - {x.To_Date_time?.split('T')[0]}</span>*/}
                <span>{x.From_Date_time} - {x.To_Date_time}</span>
                <span>{x.Available_seats}</span>
            </div>
            </div>
        </div>)
        : finall_data.map((x, index)=> <div onClick={()=>filter_index(index)} className="col-lg-4 col-md-4 col-sm-6 ">

            <div className="border border-1 rounded rounded-3 p-3 m-2 bg-light">

            <div className="d-flex justify-content-between">

                <span className="h4"><b>{x.Travels_name}</b><br/>
                <span className="h6"> {x.Bus_type}</span>
                </span>
                <span>{x.Ticket_price}</span>
            </div>

            <div className="d-flex justify-content-between">

                {/*<span>{x.From_Date_time?.split('T')[0]} - {x.To_Date_time?.split('T')[0]}</span>*/}
                <span>{x.From_Date_time} - {x.To_Date_time}</span>
                <span>{x.Available_seats}</span>
            </div>
            </div>
        </div>)}

        </div>
        </div>
        {/*<div className="col-lg-4 col-md-4 col-sm-6 ">

            <div className="border border-1 rounded rounded-3 p-3 m-2 bg-light">

            <div className="d-flex justify-content-between">

                <span className="h4"><b>Sri krishna Travels</b><br/>
                <span className="h6"> AC / 2+1 sleeper</span>
                </span>
                <span>500</span>
            </div>

            <div className="d-flex justify-content-between">

                <span>09:00PM - 8:30AM</span>
                <span>65 Seats</span>
            </div>
            </div>
        </div>*/}

        {/** */}
     
        </>
    )
}

export default Trips;