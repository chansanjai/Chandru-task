import React from "react";
import { useState } from "react";
import { useEffect } from "react";
// show data in front end--------------------
import axios from "axios";
function Showproduct(){
    const [showproduct,setShowproduct]=useState([]);
       useEffect(()=>{
        const feactallBook= async()=>{
            try{
               const res= await axios.get("http://localhost:8800/id")
               setShowproduct(res.data)
               console.log(res.data)
            }catch(err){
                console.log(err);   
            }
        }
        feactallBook()     

    },[])
    // delete in the books
    const handledelete=async (id)=>{
        try{
            await axios.delete("http://localhost:8800/id/"+id)
            window.location.reload() 

        }catch(err){
            console.log(err)
        }
    }
    return(
        <div>
            <h1>Product List</h1>
            <div>
                     <button><a href="/add">Add Product</a></button>
            </div>
            <div className="Productdetail">
                <p>Name</p>
                <p>Price</p>
                <p>OldPrice</p>
                <p>Category</p>
                <p>Description</p>
                <p>Action</p>
                <p>Update</p>
            </div>
            <div className="ProductAll">
                {showproduct.map(showpro=>(
                    
                    <div className="ProductShow" key={showpro.id}>
                     <p>{showpro.name}</p>
                     <p>{showpro.price}</p>
                     <p>{showpro.oldprice}</p>
                     <p>{showpro.category}</p>
                     <p>{showpro.descrip}</p>
                    <p><button onClick={()=>handledelete(showpro.id)}>delete</button></p>
                    <p><button><a href={`/update/${showpro.id}`}>Update</a> </button></p>
                    </div>
                ))}
            </div>

        </div>
    )
}
export default Showproduct;