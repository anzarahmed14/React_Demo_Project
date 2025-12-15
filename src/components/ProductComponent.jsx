import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";

const ProductComponent = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    //  const [preview, setPreview] = useState(null);
    //const [selectedCategory, setSelectedCategory] = useState({ id: "", categoryName: "" ,isActive:true});
    const [product, setProduct] = useState({ "id": "000", "productName": "", "price": "", "productSKU": "", "file": "", "categoryId": "" });
    const [errors, setErrors] = useState({ "productName": "", "productSKU": "" });
    useEffect(() => {
        // Fetch product details using the id

        axios.get(`http://localhost:900/api/category`)
            .then(function (response) {
                // handle success
                console.log(response);
                setCategories(response.data);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
                console.log("completed");
            });



        if (!id) return; // If no id, skip fetching

        axios.get(`http://localhost:900/api/products/${id}`)
            .then(function (response) {
                // handle success
                console.log("Product", response);
                setProduct(response.data);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            })
            .finally(function () {
                // always executed
                console.log("completed");
            });



    }, [id]);

    const handleChange = (e) => {
        let { name, value, type, checked } = e.target;

        console.log(name + " : " + value);


        if (name === "categoryId") {

            setProduct({
                ...product,
                [name]: value,
            });

        } else if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProduct({
                ...product,
                [name]: file,
            });
            //  setPreview(URL.createObjectURL(file)); 

        }
        else {
            setProduct({
                ...product,
                [name]: type === "checkbox" ? checked : value,
            });
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();


        console.log("Updating product:", product);

         const { isValid, newErrors } = validate(); // get fresh errors immediately

            if (!isValid) {
              const errorString = Object.values(newErrors).join(", ");
               alert("Please fix the following errors: " + errorString);
                return;
            }

        if (id) {
            // Update

            //alert(JSON.stringify(product));



            axios.put(`http://localhost:900/api/products/${id}`, product)
                .then((response) => {
                    console.log(response);
                    navigate("/products");
                })
                .catch((error) => {
                    console.error(error);
                });



        } else {

            // axios.post('http://localhost:900/api/products', product)
            //     .then(function (response) {
            //         console.log(response);
            //         navigate("/products");
            //     })
            //     .catch(function (error) {
            //         console.log(error);
            //     });

            const formData = new FormData();
            formData.append("id", product.id);
            formData.append("productName", product.productName);
            formData.append("price", product.price);
            formData.append("productSKU", product.productSKU);
            formData.append("categoryId", product.categoryId);
            formData.append("file", product.file); // 👈 File must go here


            axios.post("http://localhost:900/api/products", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then((response) => {
                    console.log(response);
                    navigate("/products");
                })
                .catch((error) => {
                    console.log(error);
                });


        }



    };


    const validate = () => {
    let newErrors = {};

    if (!product.productName || !product.productSKU) {
        if (!product.productName) {
            newErrors.productName = "Product Name is required";
        }
        if (!product.productSKU) {
            newErrors.productSKU = "Product SKU is required";
        }
    }

    setErrors(newErrors);
    return { isValid: Object.keys(newErrors).length === 0, newErrors };
};

    return (<>
        {/* {console.log(product)} */}

        <div className="p-10 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">
                {id ? "Edit Cart Item" : <div className=" bg-gray-200 text-2xl">ADD To CART</div>}
            </h1>

            <div className="space-y-4">
                <div>
                 <label>Product Name:</label>
                <input
                    name="productName"
                    placeholder="Product Name"
                    value={product.productName}
                    onChange={handleChange}
                    className="border p-2 w-full"
                />
              {!errors.productName ? <div>{<p style={{ color: 'red' }}>{errors.productName}</p>}</div> :  null}
              </div>
                <input
                    name="price"
                    placeholder="price"
                    value={product.price}
                    onChange={handleChange}
                    className="border p-2 w-full"
                />

                <input
                    name="productSKU"
                    placeholder="productSKU"
                    value={product.productSKU}
                    onChange={handleChange}
                    className="border p-2 w-full"
                />



                <select name="categoryId"
                    value={product.categoryId}
                    onChange={handleChange}
                >

                    <option value="">-- Select Category --</option>

                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id} >
                            {cat.categoryName}
                        </option>
                    ))}

                </select>

                {/* <div><input type="file" accept="image/*" name="file" onChange={handleChange} /></div> */}

                {
                    // product.file ? 

                    //  <div style={{ marginTop: "20px" }}><input type="file" accept="image/*" name="file" value={product.file} onChange={handleChange} />
                    <>  <img src={`http://localhost:900/uploads/${product.file}`} alt="Product Image" width="50" height="40" />


                        <div><input type="file" accept="image/*" name="file" onChange={handleChange} /></div>
                    </>

                    //     <div style={{ marginTop: "20px" }}>
                    //       <img
                    //         src={preview}
                    //         alt="preview"
                    //         width="150"
                    //         style={{ borderRadius: "10px" }}
                    //       />
                    //     </div>
                    //     </div>

                }

                <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={(e) => handleSubmit(e)}>
                    Save
                </button>

            </div>
        </div>
    </>);

}
export default ProductComponent