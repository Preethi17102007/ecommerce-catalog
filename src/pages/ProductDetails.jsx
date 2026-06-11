import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  return (
    <div className="details">
      <h1>Product Details</h1>

      <p>Selected Product ID: {id}</p>
    </div>
  );
}

export default ProductDetails;