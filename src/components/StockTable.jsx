import React from 'react';
import { db } from '../firebase';
import { doc, updateDoc, deleteDoc, increment } from 'firebase/firestore';

const StockTable = ({ products }) => {
  const handleQuantityChange = async (id, delta) => {
    const productRef = doc(db, 'products', id);
    try {
      await updateDoc(productRef, {
        quantity: increment(delta)
      });
    } catch (error) {
      console.error("Error updating quantity: ", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        console.error("Error deleting product: ", error);
      }
    }
  };

  return (
    <div className="stock-table-container">
      <h3>Inventory Status</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Min Level</th>
            <th>Price</th>
            <th>Supplier</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const isLowStock = product.quantity <= product.minStockLevel;
            return (
              <tr key={product.id} className={isLowStock ? 'low-stock-row' : ''}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>
                  {product.quantity}
                  {isLowStock && <span className="low-badge">LOW</span>}
                </td>
                <td>{product.minStockLevel}</td>
                <td>${product.unitPrice}</td>
                <td>{product.supplier}</td>
                <td>
                  <button onClick={() => handleQuantityChange(product.id, 1)}>+</button>
                  <button onClick={() => handleQuantityChange(product.id, -1)} disabled={product.quantity <= 0}>-</button>
                  <button className="delete-btn" onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StockTable;
