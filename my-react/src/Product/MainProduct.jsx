import React from "react";
 import {BrowserRouter as Broweserouter,Routes,Route} from 'react-router-dom'
import Addproduct from "./Addproduct";
import Showproduct from "./Showproduct";
import Updateproduct from "./Updataproduct";

function Mainproduct(){
    return(
        <div>
            <Broweserouter>
            <Routes>
                <Route  path="/" element={<Showproduct/>}/>
                <Route  path="/add" element={<Addproduct/>}/>
                <Route  path="/update/:id" element={<Updateproduct/>}/>
            </Routes>
            </Broweserouter>
        </div>
    )
}
export default Mainproduct; 