
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App2.css'
import CountComponent from './CountComponent'
import CountMultiple from './CountMultiple'
import Test from './Test'
import UserForm from "./components/UserForm";
import Home from './Home'
import About from './About'
import Contact from "./Contact";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import Operation from "./operation/Operation"
import Header from "./operation/Header";
import Infrastructure from "./operation/Infrastructure";
import Management from "./operation/Management";
import OperationDetails from "./operation/OperationDetails";
import DemoUseEffect from "./DemoUseEffect";
import UseEffectUseRef from "./UseEffectUseRef";
import CustomerList from "./components/CustomerList";
import CustomerForm from "./components/CustomerForm";
import UserList from "./components/UserList";
import ProductsComponent from "./components/ProductsComponent";
import ProductComponent from "./components/ProductComponent";
import ImgComponent from "./ImgComponent/ImgComponent";


function App() {
 

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/add" element={<CustomerForm />} />
        <Route path="/edit/:id" element={<CustomerForm />} />

         <Route path="/user" element={<UserList />} />
          <Route path="/addUser" element={<UserForm />} />
          <Route path="/editUser/:userId" element={<UserForm />} />

            <Route path="/products" element={<ProductsComponent />} />
             <Route path="/product/:id" element={<ProductComponent />} />
            <Route path="/product" element={<ProductComponent />} />

             <Route path="/images/:id" element={<ImgComponent />} />
      </Routes>
    </BrowserRouter>

//     <BrowserRouter>

//  {/* <Navbar /> */}
// <Header/>
//       <Routes>
// <Route path="/" element={<Home />} />
//     <Route path="/operation" element={<Operation />} />
//      <Route path="/infrastructure" element={<Infrastructure />} />
//       <Route path="/management" element={<Management />} />
// {/* <Route path="/operation/:id" element={<OperationDetails />} />  */}
//            {/* <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//          <Route path="/contact" element={<Contact />} />


//    {/* Product Route Without Parameter */}
//         {/* <Route path="/products" element={<ProductList />} /> */}

//         {/* Product Route With Parameter */}
//         {/* <Route path="/products/:id" element={<ProductDetails />} />  */}
//         {/* <Route path="/products/:id" element={<ProductDetails />} />  */}


//          <Route path="/useeffectdemo" element={<DemoUseEffect />} />    

//       </Routes>
//     </BrowserRouter>

 
  )
}

export default App
