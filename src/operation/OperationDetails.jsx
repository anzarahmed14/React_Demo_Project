import { useParams } from "react-router-dom";

export default function OperationDetails() {
  const { id } = useParams(); // read URL parameter

  return (
    <div>
      <h1>operation Details</h1>
      <p>You are viewing operation with ID: {id}</p>
    </div>
  );
}
