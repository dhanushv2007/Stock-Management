import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    quantity: 0,
    minStockLevel: 0,
    unitPrice: 0,
    supplier: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'minStockLevel' || name === 'unitPrice' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: serverTimestamp()
      });
      setProduct({
        name: '',
        category: '',
        quantity: 0,
        minStockLevel: 0,
        unitPrice: 0,
        supplier: ''
      });
      alert('Product added successfully!');
    } catch (error) {
      console.error("Error adding product: ", error);
      alert('Error adding product');
    }
  };

  return (
    <div className="add-product-form">
      <h3>Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Product Name" value={product.name} onChange={handleChange} required />
        <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} required />
        <input type="number" name="quantity" placeholder="Initial Quantity" value={product.quantity} onChange={handleChange} required />
        <input type="number" name="minStockLevel" placeholder="Min Stock Level" value={product.minStockLevel} onChange={handleChange} required />
        <input type="number" step="0.01" name="unitPrice" placeholder="Unit Price" value={product.unitPrice} onChange={handleChange} required />
        <input type="text" name="supplier" placeholder="Supplier" value={product.supplier} onChange={handleChange} required />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
