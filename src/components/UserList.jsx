import { useEffect, useState } from "react";
import { loadUsers, saveUsers } from "../utils";
import { Link } from "react-router-dom";


export default function UserList(){
    const [users, setUsers] = useState([]);

    useEffect(()=>{
        loadUsers().then((data) => setUsers(data));
    },[])

    const deleteUser =(id) =>{
        const updated = users.filter((e)=>e.userId !== id);
        setUsers(updated);
        saveUsers(updated);
    }

    return(<>
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">User List</h1>

      <Link
        to="/addUser"
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block mb-4"
      >
        Add User
      </Link>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            
            <th className="border p-2">User Name</th>
            <th className="border p-2">User Email</th>
            <th className="border p-2">User Password </th>
            <th></th>
            <th className="border p-2">Active</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border p-2">{user.userName}</td>
              <td className="border p-2">{user.userEmail}</td>
              <td className="border p-2">{user.userPwd}</td>
              <td></td>
              <td className="border p-2">
                {user.isActive ? "Active" : "Inactive"}
              </td>
              <td className="border p-2">
                <Link
                  to={`/editUser/${user.userId}`}
                  className="text-blue-600 mr-4"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteUser(user.userId)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>)
}