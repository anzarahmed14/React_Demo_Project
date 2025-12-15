import { useRef, useState} from "react";

const UserForm = () =>{

//  const [firstName,setFirstName]=useState("");
//  const [lastName,setLastName]=useState("");
// const [email,setEmail]=useState("");
// const [password,setPassword]=useState("");
// const [gender,setGender]=useState("");
// const [comment,setComment]=useState("");

//const inputRef = useRef({firstName:"",lastName:""});

// const firstNameRef =  useRef("");
// const lastNameRef =  useRef("");



const [userData, setuserData] =  useState({});


const onRefClick = ()=>{
   // alert(inputRef);

   alert(JSON.stringify(userData));

//    console.log("firstNameRef", firstNameRef.current.value);
//    console.log("lastNameRef", lastNameRef.current.value);
  
}

// const SetUserNameOnChange = (event) =>{
//    var fi = event.target.value;
//     setFirstName(name);
// }

 const onTextBoxChange = (event)=>{
    const name  = event.target.name;
    const value  = event.target.value;

    // console.log(name);
    // console.log(value);

    setuserData({
    ...userData,        // keep previous values
    [name]: value       // update only changed field
  });

 }

return (<>


<br></br>
<a>firstName</a>
<input type="text" name="firstName" id="firstName" onChange={()=>onTextBoxChange(event)}></input><br/>
<a>lastName</a>
<input type="text" name="lastName" id="lastName" onChange={()=>onTextBoxChange(event)} ></input><br/>
<button onClick={onRefClick}>Save</button>


</>)




}

export default UserForm;