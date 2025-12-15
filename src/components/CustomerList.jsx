import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadCustomers, saveCustomers } from "../utils";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    loadCustomers().then((data) => setCustomers(data));
  }, []);

  const deleteCustomer = (id) => {
    const updated = customers.filter((x) => x.id !== id);
    setCustomers(updated);
    saveCustomers(updated);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Customer List</h1>

      <Link
        to="/add"
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block mb-4"
      >
        Add Customer
      </Link>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Mobile</th>
            <th className="border p-2">Active</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((cust) => (
            <tr key={cust.id}>
              <td className="border p-2">{cust.firstName}</td>
              <td className="border p-2">{cust.lastName}</td>
              <td className="border p-2">{cust.email}</td>
              <td className="border p-2">{cust.mobileNo}</td>
              <td className="border p-2">
                {cust.isActive ? "Active" : "Inactive"}
              </td>
              <td className="border p-2">
                <Link
                  to={`/edit/${cust.id}`}
                  className="text-blue-600 mr-4"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteCustomer(cust.id)}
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
  );
}
