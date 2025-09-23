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
imageurl:'https://copilot.microsoft.com/th/id/BCO.89b6898e-bf9a-46c6-bdc6-5ef7374f6260.png',
id:Math.floor(Math.random()*100000000+804811),
}
,
{
name:'Vivo acepods',
price:440,
imageurl:'https://copilot.microsoft.com/th/id/BCO.a0dcd869-8113-4d83-ac1a-f7e617e42d50.png',
id:Math.floor(Math.random()*100000000+804811),
},
{
  name:'Smart watch Motofit-4',
  imageurl:'https://copilot.microsoft.com/th/id/BCO.9444a7fe-a9be-45b9-bf0e-8209e71994d9.png',
  price:'790',
  id:Math.floor(Math.random()*100000000+804811),
},
{
  name:'Apple iPad Air 5th Gen',
  imageurl:'https://copilot.microsoft.com/th/id/BCO.3d129ed2-20b9-4335-bb18-66d9772f8825.png',
  price:999,
  id:Math.floor(Math.random()*100000000+804811)
},
{
name:'Sony headphones',
  imageurl:'https://copilot.microsoft.com/th/id/BCO.9d3bd2d8-ca68-4288-ba8e-43603ca4ad39.png',
  price:650,
  id:Math.floor(Math.random()*100000000+804811)
},
{
name:'S23 utlra',
price:1300,
imageurl:'https://copilot.microsoft.com/th/id/BCO.83fad712-35a8-44bc-9a36-a20b09657f12.png',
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