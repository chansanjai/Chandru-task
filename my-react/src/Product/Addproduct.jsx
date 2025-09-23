import React from "react";
import axios from "axios";
import { useState ,useNavigate} from "react";
function Addproduct(){
    
    const [productname,setProductname]=useState({
        name:"",
        price:"",
        oldprice:"",
        category:"",
        descrip:""
    });
    const handlechange=(e)=>{
        setProductname((prev) =>({
            ...prev,[e.target.name]:e.target.value
        }))
    };
    // const navigate=useNavigate()
    const handclick= async e=>{
        e.preventDefault()
        try{
            await axios.post('http://localhost:8800/id',productname)
            // navigate('/home')
        }catch(err){
         console.log(err)
        }

    }
    return(
        <div className="form">
            <h1>Add Product</h1>
            <input type="text" placeholder="Name" onChange={handlechange}  name='name'/>
            <input type="text" placeholder="Price"  onChange={handlechange} name="price"/>
            <input type="text" placeholder="OldPrice"  onChange={handlechange} name="oldprice"/>
            <input type="text" placeholder="Category"  onChange={handlechange} name="category"/>
            <input type="text" placeholder="Descrip"  onChange={handlechange} name="descrip"/>
         <button onClick={handclick}> Add Product </button>
        </div>
    )  
}
export default Addproduct;