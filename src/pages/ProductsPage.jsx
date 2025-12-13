import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoMdAddCircleOutline } from "react-icons/io";
import toast, { Toaster } from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import DeletePage from "./DeletePage";
import { PlusCircle } from "lucide-react"; // add this import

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
  const demoData = [
{
name:'Canon R7 camera',
price:765,
imageurl:'/images/canonR7.png',
id:Math.floor(Math.random()*100000000+804811),
}
,
{
name:'Vivo airpods',
price:440,
imageurl:'/images/vivoAirpods.png',
id:Math.floor(Math.random()*100000000+804811),
},
{
  name:'Smart watch Motofit-4',
  imageurl:'/images/smartWatch.png',
  price:'790',
  id:Math.floor(Math.random()*100000000+804811),
},
{
  name:'Apple iPad Air 5th Gen',
  imageurl:'/images/appleIpad.png',
  price:999,
  id:Math.floor(Math.random()*100000000+804811)
},
{
name:'Sony headphones',
  imageurl:'/images/sonyHeadphones.png',
  price:650,
  id:Math.floor(Math.random()*100000000+804811)
},
{
name:'Samsung S23 utlra',
price:1300,
imageurl:'/images/samsungUltra.png',
id:Math.floor(Math.random()*100000000+804811),
},
]

useEffect(() => {
  const saved = localStorage.getItem("Products");
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.length === 0) {
      localStorage.setItem("Products", JSON.stringify(demoData));
      setProducts(demoData);
    } else {
      setProducts(parsed);
    }
  } else {
    localStorage.setItem("Products", JSON.stringify(demoData));
    setProducts(demoData);
  }
}, []);



  // delete handler
  const confirmDelete = (product) => {
    const updated = products.filter((p) => p.id !== product.id);
    setProducts(updated);
    localStorage.setItem("Products", JSON.stringify(updated));
    toast.success(`${product.name} deleted successfully`);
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
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-800 dark:text-white">
            All Products
          </h1>
         <Link
  to="/create"
  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl 
             bg-indigo-500 dark:bg-emerald-500 text-white font-semibold 
             shadow-md hover:shadow-lg hover:bg-indigo-600 
             dark:hover:bg-emerald-600 transition-all duration-300"
>
  <PlusCircle className="w-5 h-5 text-emerald-300 dark:text-emerald-200" />
  Add Products
</Link>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <p className="text-xl md:text-2xl font-semibold text-zinc-700 dark:text-slate-300">
              🚫 No Products Found
            </p>
            <p className="mt-3 text-zinc-500 dark:text-slate-400 text-base md:text-lg">
              Try refreshing the page to reload products, or add your own to get started.
            </p>
            <Link
              to="/create"
              className="mt-6 inline-block  px-6 py-3 rounded-xl bg-indigo-500 dark:bg-emerald-500 text-white font-semibold shadow-md hover:shadow-lg hover:bg-indigo-600 dark:hover:bg-emerald-600 transition-all duration-300"
            >
              <div className="flex gap-2"><PlusCircle className="w-5 h-5 text-emerald-300 dark:text-emerald-200" /> Add Your First Product</div>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.reverse().map((product) => (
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