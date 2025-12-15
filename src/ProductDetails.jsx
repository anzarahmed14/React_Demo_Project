import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams(); // read URL parameter

  return (
    <div>
      <h1>Product Details</h1>
      <p>You are viewing product with ID: {id}</p>
    </div>
  );
}
