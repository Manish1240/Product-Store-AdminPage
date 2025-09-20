import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import toast from "react-hot-toast";

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

function EditProductModal({ isOpen, onClose, product, onUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    imageurl: "",
  });

  // Sync product data
  useEffect(() => {
    if (product && typeof product === "object") {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        imageurl: product.imageurl || "",
      });
    }
  }, [product]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Update parent state
    onUpdate({ ...product, ...formData });

    // ✅ Show toast (will now work if <Toaster/> is in App.jsx)
    // toast.success(`${formData.name || "Product"} updated successfully!`);

    // Close modal
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
        >
          <motion.div
            className="w-full max-w-md bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-2xl border border-zinc-200 dark:border-slate-700"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-zinc-800 dark:text-white">
                ✏️ Edit Product
              </h3>
              <button
                onClick={onClose}
                className="text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition"
              >
                <IoMdClose className="text-2xl" />
              </button>
            </div>

            {/* Preview Section */}
            <div className="mb-4 flex items-center gap-4">
              {formData.imageurl ? (
                <img
                  src={formData.imageurl}
                  alt="preview"
                  className="w-16 h-16 rounded-lg object-cover border border-zinc-300 dark:border-slate-600"
                />
              ) : (
                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-zinc-200 dark:bg-slate-700 text-zinc-500 text-sm">
                  No Image
                </div>
              )}
              <div>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Preview of product being edited
                </p>
                <p className="font-medium text-zinc-800 dark:text-white">
                  {formData.name || "Unnamed Product"}
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-slate-300">
                  Product Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInput}
                  type="text"
                  className="w-full px-4 py-2 mt-1 rounded-xl bg-white dark:bg-slate-800 border border-zinc-300 dark:border-slate-600 text-zinc-900 dark:text-white focus:ring-2 focus:ring-indigo-400 dark:focus:ring-emerald-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-slate-300">
                  Price ($)
                </label>
                <input
                  name="price"
                  value={formData.price}
                  onChange={handleInput}
                  type="number"
                  className="w-full px-4 py-2 mt-1 rounded-xl bg-white dark:bg-slate-800 border border-zinc-300 dark:border-slate-600 text-zinc-900 dark:text-white focus:ring-2 focus:ring-indigo-400 dark:focus:ring-emerald-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-slate-300">
                  Image URL
                </label>
                <input
                  name="imageurl"
                  value={formData.imageurl}
                  onChange={handleInput}
                  type="url"
                  className="w-full px-4 py-2 mt-1 rounded-xl bg-white dark:bg-slate-800 border border-zinc-300 dark:border-slate-600 text-zinc-900 dark:text-white focus:ring-2 focus:ring-indigo-400 dark:focus:ring-emerald-400 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-semibold transition"
              >
                Save Changes
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EditProductModal;
