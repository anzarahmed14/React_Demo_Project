import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdEdit, MdDeleteForever } from "react-icons/md";
import ProductComponent from "./ProductComponent";
// import { IconButton , Tooltip,DeleteIcon } from "@material-tailwind/react";
const ProductsComponent = () => {


    const [products, setProducts] = useState([]);
    // const [price, setPrice] = useState([]);
    //const [count,setCount] = useState(1);
    // const[allPrice,setAllPrice]=useState();

    const [productRows, setProductRows] = useState([]);

    //const [productRows, setProductRows] = useState([{ "id": "000", "count": 0 }]);

    const navigate = useNavigate();
    // const IncreaseCount = (id) => {
    //       setProductRows(prev =>
    //   prev.map(r => (r.id === id ? { ...r, count: (r.count ?? 0) + 1 } : r))
    // );

    // }
    const IncreaseCount = (product) => {

        setProductRows(prev => {
            // Check if product exists
            const found = prev.find(p => p.id === product.id);
           

            // console.log("allPrice",allPrice)
            // If product not found → add it with count = 1
            if (!found) {
                return [...prev, { ...product, count: 1 , totalPrice:product.price}];
            }

            // If found → increase count
            return prev.map(p =>
                p.id === product.id
                    ? { ...p, count: p.count + 1, totalPrice: (product.price * (p.count + 1)) }
                    : p
            );
           
        });
    };

    console.log("productrows", productRows)

    // const DecreaseCount = (id) => {
    //     setProductRows(prev =>
    //         prev.map(r =>
    //             r.id === id ? { ...r, count: Math.max((r.count ?? 0) - 1, 0) } : r
    //         )
    //     );
    // }

    const DecreaseCount = (product) => {
        setProductRows(prev => {
            const found = prev.find(p => (p.id === product.id  && p.count > 0));

            // If product not found → add it with count = 0
            if (!found) {
                return [...prev, { ...product, count: 0 ,totalPrice:product.price}];
            }

            return prev.map(p =>
               (p.id === product.id)
                    ? { ...p, count: Math.max(p.count - 1, 0) ,totalPrice: Math.max((p.totalPrice-product.price),0)}
                    : p
            );
        });
    };

    const getProducts = () => {
        axios.get('http://localhost:900/api/products')
            .then(function (response) {
                // handle success
                console.log(response);
                setProducts(response.data);
                //navigate(`/products`);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
                console.log("completed");
            });
    }


    useEffect(() => {
        getProducts();
    }, []);

    const OnProductEdit = (e, id) => {
        e.preventDefault();   // ⛔ Stop default action (like page refresh or link navigation)
        //alert("Edit Product with ID: " + id);
        // <ProductComponent/>
        navigate(`/product/${id}`);
    };

    const OnProductDelete = (e, id) => {
        e.preventDefault();   // ⛔ Stop default action (like page refresh or link navigation)
        //alert("Delete Product with ID: " + id); 


        axios.delete(`http://localhost:900/api/products/${id}`)
            .then(function (response) {
                // handle success
                console.log(response);
                getProducts();
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
                console.log("completed");
            });
        //  const updated = products.filter((e)=>e.id !== id);
        //         setProducts(updated);

        //navigate(`/products`);}

    }
    return (<>

        <body >
            <div className="flex justify-center items-center h-screen">
                <div className="grid grid-cols-3 bg-gray-300 p-20 rounded-2xl">
                    {/* <div className="bg-gray-300"> */}
                    <div className="col-span-2 col-start-1 bg-gray-100 p-10">
                        <div className="text-2xl font-serif pb-2 flex justify-between">Shopping Cart<span className="text-sm">{products.length} Items </span></div>
                        <hr className="my-4 border-gray-300" />

                        <div className="m-2" >
                            <table class="w-full">
                                <thead className=" ">
                                    <tr className=" text-gray-400 text-sm">
                                        {/* <th className="border p-2">Product ID</th>   */}
                                        <th className="py-2 px-2">PRODUCT DETAILS</th>
                                        <th className="py-2 px-2" >PRICE</th>
                                        {/* <th className="py-2 px-2" >Product Image</th> */}
                                        <th className="py-2 px-2" >CATEGORY</th>
                                        <th className="py-2 px-2" >QUANTITY</th>
                                        <th className="py-2 px-2" >TOTAL PRICE</th>
                                        <th className="py-2 px-2 text-center" >EDIT</th>
                                        <th className="py-2 px-2 text-center">DELETE</th>
                                    </tr>
                                </thead>

                                <tbody className="">
                                    {products.map((prod) => {
                                        const found = productRows.find(p => p.id === prod.id);
                                        return (
                                            <tr key={prod.id} >
                                                {/* <td className="border p-2">{prod.id}</td> */}
                                                <td className="py-2 px-2">
                                                    <div className="flex items-center justify-between">


                                                        {/* Product Image (Right) */}
                                                        <img
                                                            src={`http://localhost:900/uploads/${prod.productImage}`}
                                                            alt="Product Image"
                                                            className="w-[50px] h-[40px] object-cover"
                                                        />

                                                        {/* Product Name (Left) */}
                                                        <span>{prod.productName}</span>


                                                    </div>
                                                </td>
                                                <td className="py-2 px-2 ">{prod.price}</td>
                                                <td className="py-2 px-2 ">{prod.category.categoryName}</td>
                                                <td className="py-2 px-2 ">
                                                    <button onClick={() => IncreaseCount(prod)}> + </button>
                                                    <span className="p-2">{found?.count ?? 0}</span>
                                                    <button onClick={() => DecreaseCount(prod)}> - </button>
                                                </td>
                                                  <td className="py-2 px-2 ">{found?.totalPrice ?? 0}</td>
                                                <td className="py-2 px-2 text-center"><a href="#" className="flex justify-center items-center text-gray-500 hover:text-blue-700" onClick={(e) => OnProductEdit(e, prod.id)}>
                                                    <MdEdit />
                                                </a></td>
                                                <td className="py-2 px-2 ">
                                                    <a href="#" className="flex justify-center items-center" onClick={(e) => OnProductDelete(e, prod.id)}>

                                                        {/* <Tooltip content="Edit User"> */}
                                                        {/* <IconButton variant="text">  */}
                                                        {/* <DeleteIcon className="text-red-600 hover:text-red-700 text-center" /> */}
                                                        <MdDeleteForever size={20} className="text-gray-500 hover:text-black" />
                                                        {/* </IconButton> */}
                                                        {/* </Tooltip>  */}
                                                    </a></td>

                                            </tr>

                                        )
                                    })}
                                </tbody>

                            </table>
                        </div>
                    </div>
                    <div className="col-span-1 col-start-3 bg-gray-200 h-90 pt-8">
                        <div className="p-2">
                            <div className="text-sm font-serif p-2 ">Order Summary</div>
                            <hr className="my-4 border-gray-300" />
                            <div className="text-sm flex justify-between">Items {products.length}</div>
                            <span>Price</span>
                        </div>


                    </div>
                </div>
            </div>
            {/* </div> */}
        </body>
    </>
    );
}
export default ProductsComponent;