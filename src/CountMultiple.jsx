import { useState } from "react";

const CountMultiple = () =>{

    const [count,setCount] = useState(10);

     const [firstName,setfirstName] = useState(10);

    const IncreaseCount = () =>{
        setCount(count+1);
    }

    const DecreaseCount =() =>{
        setCount(count-1);
    }

    const handleSave =()=>{
       alert(firstName);
    }


    
    const onFirstNameChange =(event)=>{
        var firstName = event.target.value;
       setfirstName(firstName);
    }


    return (<>
        <button onClick={IncreaseCount}>Increase Count</button>
        <a>{count}</a>
        <button onClick={DecreaseCount}>Decrease Count</button>

        <button onClick={()=>handleSave()}>Save</button>

        <input type="text" name="firstName"  id="firstName" onChange={()=>onFirstNameChange(event) } ></input>

        </>)
       
        
    
}

export default CountMultiple;