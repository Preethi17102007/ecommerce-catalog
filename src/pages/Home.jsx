import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    title: "Smart Watch",
    price: 99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    id: 2,
    title: "Headphones",
    price: 59,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    id: 3,
    title: "Laptop",
    price: 799,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  }
];

function Home() {
  return (
    <div className="container">
      <h1>Product Catalog</h1>

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;