import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { addToCart, cartItems } = useContext(CartContext);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ name: '', description: '', price: 0, stock: 0 });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const isAdmin = user?.role === 'admin';

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (err: any) {
      setError('Failed to fetch products');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, form);
        setSuccess('Product updated successfully');
      } else {
        await api.post('/products', form);
        setSuccess('Product created successfully');
      }
      setForm({ name: '', description: '', price: 0, stock: 0 });
      setEditingId(null);
      fetchProducts();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  const editProduct = (p: Product) => {
    setForm({ name: p.name, description: p.description, price: p.price, stock: p.stock });
    setEditingId(p._id);
  };

  const deleteProduct = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/products/${id}`);
      setSuccess('Product deleted');
      fetchProducts();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {error && <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 mb-4 rounded">{success}</div>}

      {isAdmin && (
        <div className="bg-white p-6 rounded shadow mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full border p-2 rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price</label>
              <input type="number" step="0.01" className="w-full border p-2 rounded" value={form.price} onChange={e => setForm({...form, price: parseFloat(e.target.value)})} required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea className="w-full border p-2 rounded" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Stock</label>
              <input type="number" className="w-full border p-2 rounded" value={form.stock} onChange={e => setForm({...form, stock: parseInt(e.target.value)})} required />
            </div>
            <div className="md:col-span-2 space-x-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                {editingId ? 'Update' : 'Create'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', description: '', price: 0, stock: 0 })}} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((p) => (
              <tr key={p._id}>
                <td className="px-6 py-4 whitespace-nowrap">{p.name}</td>
                <td className="px-6 py-4">{p.description}</td>
                <td className="px-6 py-4 whitespace-nowrap">${p.price.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{p.stock}</td>
                {isAdmin ? (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button onClick={() => editProduct(p)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                    <button onClick={() => deleteProduct(p._id)} className="text-red-600 hover:text-red-900">Delete</button>
                  </td>
                ) : (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {(() => {
                      const inCartQty = cartItems.find(i => i.product === p._id)?.qty || 0;
                      const isLimitReached = inCartQty >= p.stock;
                      return (
                        <button 
                          onClick={() => addToCart({ product: p._id, name: p.name, price: p.price, qty: 1 }, p.stock)}
                          disabled={isLimitReached}
                          className={`w-full text-center px-4 py-1.5 rounded-lg font-bold transition-all ${
                            isLimitReached
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200' 
                              : 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md'
                          }`}
                        >
                          {p.stock <= 0 ? 'Out of Stock' : isLimitReached ? 'Limit Reached' : 'Add to Cart'}
                        </button>
                      );
                    })()}
                  </td>
                )}
              </tr>
            ))}
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  No products found. {isAdmin && 'Create one above!'}
                </td>
              </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
