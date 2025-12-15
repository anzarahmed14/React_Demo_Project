import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadCustomers, saveCustomers } from "../utils";

export default function CustomerForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNo: "",
    isActive: true
  });

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    loadCustomers().then((data) => {
      setCustomers(data);

      if (id) {
        const cust = data.find((x) => x.id === parseInt(id));
        if (cust) setForm(cust);
      }
    });
  }, [id]);

  const handleChange = (e) => {
    let { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let updatedList = [];

    if (id) {
      // Update
      updatedList = customers.map((c) =>
        c.id === parseInt(id) ? form : c
      );
    } else {
      // Create
      const newCustomer = {
        id: Date.now(),
        ...form,
      };
      updatedList = [...customers, newCustomer];
    }

    saveCustomers(updatedList);
    navigate("/");
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Edit Customer" : "Add Customer"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="mobileNo"
          placeholder="Mobile No"
          value={form.mobileNo}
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
