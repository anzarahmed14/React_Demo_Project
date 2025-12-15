export const loadCustomers = async () => {
  let data = localStorage.getItem("customers");

  if (data) return JSON.parse(data); // load from LS

  const response = await fetch("/customer.json"); // first time load json file
  const customers = await response.json();

  localStorage.setItem("customers", JSON.stringify(customers));
  return customers;
};

export const saveCustomers = (customers) => {
  localStorage.setItem("customers", JSON.stringify(customers));
};

export const loadUsers = async() =>{
  let data = localStorage.getItem("users");

  if(data) return JSON.parse(data);

  const response = await fetch("/user.json");
  const users = await response.json();

  localStorage.setItem("users", JSON.stringify(users));
  return users;
}

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
}