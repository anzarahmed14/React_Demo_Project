import { Link } from "react-router-dom";
import { useState } from "react";
export default function Opeartion() {
const [id,setID] = useState(0);
   const operation = [
        {id:1, name:"Insert"},
         {id:2, name:"Update"},
          {id:3, name:"Delete"},
          {id:4, name:"Find"}
    ]
 const listItems=(id)=>{
  setID(id);
 }
   
  return (
    <div>
      <h1>Opeartion Page</h1>
      <p>Welcome to our website.</p>
     <ul>
        {operation.map((el)=>(
          

            <li key={el.id}>
              
               <div> <button onClick={ ()=>{listItems(el.id)}}>{el.name}</button></div>
            </li>
        ))}
     </ul>

     <span> {id}</span>
    </div>
  );
}
