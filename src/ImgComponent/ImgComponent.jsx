import axios from "axios";
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";

const ImgComponent = () => {
    const {id}=useParams();
const [images, setImages] = useState({ "imageName": "",
    "imageData": "",
    "isActive": true,
    "id": ""});
useEffect(() => {
 if (!id) return; // If no id, skip fetching

        axios.get(`http://localhost:900/api/images/${id}`)
            .then(function (response) {
                // handle success
                console.log("Images",response);
                setImages(response.data);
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
    return (
        <>  
        <img src={`http://localhost:900/uploads/${images.imageData}`} alt="Product Image" width="200" height="200"/>
        </>
    )
}
export default ImgComponent;