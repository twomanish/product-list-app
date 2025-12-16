import { useState } from "react";

export default function AddProducts({ onAddProduct }) {
  const [form, setForm] = useState({
    productId: "",
    productName: "",
    price: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAddProduct({
      id: form.productId,
      name: form.productName,
      price: Number(form.price)
    });
    setForm({ productId: "", productName: "", price: "" });
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        name="productId"
        placeholder="Product ID"
        value={form.productId}
        onChange={handleChange}
      />
      <input
        name="productName"
        placeholder="Product Name"
        value={form.productName}
        onChange={handleChange}
      />
      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        type="number"
      />
      <button type="submit">Add Product</button>
    </form>
  );
}
