
import React from "react";
import axios from "axios";
import { useState ,useNavigate} from "react";
import { useLocation } from "react-router-dom";
function Updateproduct(){
     
    const [upproduct,setUpproduct]=useState({
        name:"",
        price:"",
        oldprice:"",
        category:"", 
        descrip:""
    });
        
    const location=useLocation()
    const updateid=location.pathname.split("/")[2];
    
    const handlechange=(e)=>{
        setUpproduct((prev) =>({
            ...prev,[e.target.name]:e.target.value
        }))
    }; 
    const handclick= async e=>{
        e.preventDefault()
        try{
            await axios.put('http://localhost:8800/id/'+updateid,upproduct)
            // navigate('/')
        }catch(err){
         console.log(err)
        }

    }
    return(
        <div className="form">
            <h1>Updata new Book</h1>
            <input type="text" placeholder="Name" onChange={handlechange}  name='name'/>
            <input type="text" placeholder="Price"  onChange={handlechange} name="price"/>
            <input type="text" placeholder="Oldprice"  onChange={handlechange} name="oldprice"/>
            <input type="text" placeholder="Category"  onChange={handlechange} name="category"/>
            <input type="text" placeholder="descrip"  onChange={handlechange} name="descrip"/>
 

            
         <button onClick={handclick}> Update New Book</button>
        </div>
    ) 
}
export default Updateproduct;