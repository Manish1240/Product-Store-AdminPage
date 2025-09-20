import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoMdAddCircleOutline } from "react-icons/io";
import toast, { Toaster } from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import DeletePage from "./DeletePage";

// ---- Edit Modal ----
function EditModal({ isOpen, onClose, product, onSave }) {
  const [formData, setFormData] = useState(product || {});

  useEffect(() => {
    if (product) setFormData(product);
  }, [product]);

  if (!isOpen) return null;

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...product, ...formData });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-zinc-800 dark:text-white">
          Edit Product
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={formData.price || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            required
          />
          <input
            type="url"
            name="imageurl"
            placeholder="Image URL"
            value={formData.imageurl || ""}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-zinc-300 dark:bg-slate-600 text-zinc-800 dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---- Products Page ----
function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("Products");
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  // delete handler
  const confirmDelete = (product) => {
    const updated = products.filter((p) => p.id !== product.id);
    setProducts(updated);
    localStorage.setItem("Products", JSON.stringify(updated));
    toast.success(`🗑️ ${product.name} deleted successfully`);
  };

  // edit handler
  const saveEditedProduct = (updatedProduct) => {
    const updated = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updated);
    localStorage.setItem("Products", JSON.stringify(updated));
    toast.success(`${updatedProduct.name} updated successfully`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-zinc-100 dark:from-slate-900 dark:to-slate-800 px-6 py-10 pt-24 font-[Inter] transition-colors duration-500">
      {/* 🔔 Toast container */}
     

      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-800 dark:text-white">
            All Products
          </h1>
          <Link
            to="/create"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-semibold transition duration-300"
          >
            <IoMdAddCircleOutline className="text-xl" />
            Add Product
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="text-zinc-600 dark:text-slate-300 text-lg">
            No products found. Start by adding one!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEdit={() => {
                  setSelectedProduct(product);
                  setEditModal(true);
                }}
                onDelete={() => {
                  setSelectedProduct(product);
                  setDeleteModal(true);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      <DeletePage
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        product={selectedProduct}
        onConfirm={confirmDelete}
      />

      {/* Edit Modal */}
      <EditModal
        isOpen={editModal}
        onClose={() => setEditModal(false)}
        product={selectedProduct}
        onSave={saveEditedProduct}
      />
    </div>
  );
}

export default ProductsPage;
