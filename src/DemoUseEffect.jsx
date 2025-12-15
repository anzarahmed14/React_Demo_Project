import { useEffect, useRef, useState } from "react";


const DemoUseEffect = () =>{
const inputRef = useRef(null);
      const [count,setCount] = useState(10);

    const [name, setName] = useState("");

       const IncreaseCount = () =>{
        setCount(count+1);
    }

    const DecreaseCount =() =>{
        setCount(count-1);
    }



 // Runs when the 'name' value changes
  useEffect(() => {
    if (name) {
      console.log("Name updated:", name);
    }
  }, [name]);


  const testCall = () =>{
    console.log("hello ");

  }



   // Runs when the 'name' value changes
  useEffect(() => {
     testCall();
     console.log("Count called :", count);
   
  }, [count]);


    // Runs only on component mount (like componentDidMount)
  useEffect(() => {
    console.log("Component mounted");
  }, []);


    const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted: " + name);
  };

  
  const onRefClick = ()=>{
    alert(inputRef.current.value);
  }

    return (<>
       <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Basic Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 w-full rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>

  <button onClick={IncreaseCount}>Increase Count</button>
        <a>{count}</a>
        <button onClick={DecreaseCount}>Decrease Count</button>



      <input
        type="text"
        ref={inputRef}
        placeholder="Type something..."
        className="border p-2 w-full rounded"
      />

    <button onClick={onRefClick}>Test ref</button>

    </>)
}

export default DemoUseEffect;