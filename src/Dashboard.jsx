import { useMemo } from "react";
import AddProduct from "./AddProducts";
import ProductList from "./ProductList";
import ProductSummary from "./ProductSummary";
import { useProducts } from "./useproducts";
import { useTotalCount } from "./useTotalCount";



export default function Dashboard() {
  console.log("Dashboard rendered");
  const { products, addProduct } = useProducts();

  const getTotalCount = useTotalCount(products);

  // Derived value: unique product names
  const uniqueNames = useMemo(() => {
    const set = new Set(products.map((p) => p.name));
    return [...set];
  }, [products]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Dashboard</h2>

      <AddProduct onAddProduct={addProduct} />

      <ProductList products={products} />

      {/* Class Component */}
      <ProductSummary totalCount={getTotalCount()} />

      <h4>Unique Product Names:</h4>
      <ul>
        {uniqueNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
