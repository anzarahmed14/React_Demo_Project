import { useState } from "react";

const CountComponent = ()=>{

    const [ count, setCount] =  useState(0);

    const HandleClick =()=>{
        
        setCount(count + 1);

    }
    function test(){
        
        setCount(count + 1);
    }

   

    return(<>
       <span> {count}</span>
       <button onClick={()=>setCount(count+1)}>Set Count</button>
     <button onClick={()=>HandleClick()}>Set Count</button>
      <button onClick={test}>Set Count</button>
    </>)
}



export default CountComponent;
