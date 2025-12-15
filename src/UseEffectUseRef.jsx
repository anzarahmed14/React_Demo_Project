import { useEffect, useRef, useState } from "react";

const UseEffectUseRef= () =>{
const [name,setName] = useState("Neha");
const inputRef = useRef(null);
const setUserName = (event)=>{
    const name= event.target.value
    setName(name);
}

useEffect(() => {
    if (name) {
      console.log("Name updated:", name);
    }
  }, [name]);
return(
    <>
    <input type="text" name="firstName"  id="firstName" onChange={()=>setUserName(event) } ></input>
    <input
        type="text"
        ref={inputRef}
        placeholder="Type something..."
        className="border p-2 w-full rounded"
      />
    </>
)
}

export default UseEffectUseRef;