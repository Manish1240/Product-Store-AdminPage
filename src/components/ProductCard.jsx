import { IoMdCreate, IoMdTrash } from "react-icons/io";

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md overflow-hidden border border-zinc-200 dark:border-slate-700">
      {product.imageurl ? (
        <img
          src={product.imageurl}
          alt={product.name}
          className="w-full h-56 object-cover" // ⬅️ increased from h-40 to h-56
        />
      ) : (
        <div className="w-full h-56 flex items-center justify-center bg-zinc-200 dark:bg-slate-700 text-zinc-500">
          No Image
        </div>
      )}

      <div className="p-4">
        <h3 className="text-lg font-semibold text-zinc-800 dark:text-white truncate">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-slate-300 mb-4">
          ${product.price}
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onEdit}
            className="px-3 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-600 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white"
          >
            <IoMdCreate />
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white"
          >
            <IoMdTrash />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
