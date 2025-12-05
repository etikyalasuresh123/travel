import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'

function Help(){
    return(
        <div>
            <div className="row mt-5">
                <div className="col-6">
                    <div className="row">
                        <div className="col-6">
                            <div class="card text-dark bg-light mb-3" >
                        <div class="card-header">Support Team</div>
                        <div class="card-body">
                            <h5 class="card-title">080-245463637</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                        </div>

                        </div>

                         <div className="col-6">
                            <div class="card text-dark bg-light mb-3" >
                        <div class="card-header">Customer Support</div>
                        <div class="card-body">
                            <h5 class="card-title">+91 8448748748</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                        </div>

                        </div>


                         <div className="col-6">
                            <div class="card text-dark bg-light mb-3" >
                        <div class="card-header">Technicall Issues</div>
                        <div class="card-body">
                            <h5 class="card-title">Travel@gmail.com</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                        </div>

                        </div>


                         <div className="col-6">
                            <div class="card text-dark bg-light mb-3" >
                        <div class="card-header">About</div>
                        <div class="card-body">
                            <h5 class="card-title"><a href="#">know more about</a></h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                        </div>
                        </div>

                        </div>




                    </div>
                    
                   

                </div>
                <div className="col-6">
                     <center><h2><b>Customer Support</b></h2></center>
            <form>
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Name</label>
                <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
            </div>
  
            <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">Mobile</label>
                <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                
            </div>
           
            <div class="mb-3">
                <label class="exampleFormControlTextarea1" for="exampleCheck1">Example Textarea</label>
                <textarea className="form-control" id="exampleFormControlTextarea1"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Submit</button>
</form>

                </div>

            </div>
        </div>
    )
}

export default Help;