import { useEffect, useLayoutEffect, useRef } from "react";

export default function ProductList({ products }) {
  const listRef = useRef(null);

  // Log when products change
  useEffect(() => {
    console.log("Product list updated:", products);
  }, [products]);

  // Auto-scroll to bottom
  useLayoutEffect(() => {
    const ul = listRef.current;
    if (ul) ul.scrollTop = ul.scrollHeight;
  }, [products]);

  return (
    <ul
      ref={listRef}
      style={{
        height: "150px",
        overflowY: "scroll",
        border: "1px solid black",
        padding: "10px"
      }}
    >
      {products.map((p, index) => (
        <li key={index}>
          {p.id} — {p.name} — ${p.price}
        </li>
      ))}
    </ul>
  );
}
