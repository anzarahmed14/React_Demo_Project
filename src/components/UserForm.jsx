import {   useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadUsers, saveUsers } from "../utils";

export default function UserForm(){
     const navigate = useNavigate();

    const {userId} = useParams();

    const [form,setForm]= useState({
        userName:"",
        userEmail:"",
        userPwd:"",
        isActive:true
    });

    const [users,setUsers]= useState([]);

    useEffect(()=>{
        loadUsers().then((data)=>{
            setUsers(data);

            if(userId){
                const usr = data.find((u)=> u.userId === parseInt(userId));
                if(usr) setForm(usr);
            }
        })
    },[userId])

    const handleChange =(e)=>{
        let {name,value,type,checked} = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        let updatedList = [];
        if(userId){
            // Update
            updatedList = users.map((u)=>
                u.userId === parseInt(userId) ? form : u
            );
        }
        else{
            // Create
            const newUser = {
                userId: Date.now(),
                ...form,
            };
            updatedList = [...users, newUser];  
        }
        saveUsers(updatedList);
        navigate("/user");
    }


    return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {userId ? "Edit User" : "Add User"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="userName"
          placeholder="User Name"
          value={form.userName}
          onChange={handleChange}
          className="border p-2 w-full"
        />

       

        <input
          name="userEmail"
          placeholder="Email"
          value={form.userEmail}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="userPwd"
          placeholder="Password"
          value={form.userPwd}
          onChange={handleChange}
          className="border p-2 w-full"
        />                                                                      
          
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleChange}
          />
          <span>Is Active</span>
        </label>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
}