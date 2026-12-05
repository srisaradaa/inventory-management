import { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import ProductRow from "./ProductRow";
import api from '../api/ProductApi';
import ProductForm from "./ProductForm";
import DeleteConfirmDialog from "./DeleteConfirmDialog";

const ProductTable = () => {

  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);

  const fetchProducts = () => {
    api.get("", {
      headers: {
        Accept: "application/json"
      }
    }).then((response) => setProducts(response.data))
    .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  console.log(products);
  
  const handleEdit = (product) => {
    setEditingProduct(product);
    setOpen(true);
  };

  const handleDelete = (product) => {
    setDeletingProduct(product);
  };

  const deleteProduct = (product) => {
    api.delete(`/${product.id}`)
    .then(() => {
      fetchProducts();
      setDeletingProduct(null);
    }).catch((error) => console.log(error));
  };

  const handleAdd = () => {
    setEditingProduct(null); 
    setOpen(true);
  }
  
  return (
    <div>
      <h1 className="font-semibold mb-5 pl-3 text-xl text-white py-3 bg-emerald-800">Products</h1>
      <button
        onClick={handleAdd}
        className="mb-4 bg-emerald-700 text-white px-4 py-2 ml-3 rounded-md flex items-center gap-1 cursor-pointer">
        <IoMdAdd className="text-lg"/>
        Add Product
      </button>
      <table className="w-full">
        <thead>
          <tr>
            <th className="px-4 py-3 text-left border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold">Name</th>
            <th className="px-4 py-3 text-left border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold">Category</th>
            <th className="px-4 py-3 text-right border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold w-40">Quantity in Stock</th>
            <th className="px-4 py-3 text-right border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold w-40">Unit Price</th>
            <th className="px-4 py-3 text-left border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold">Supplier</th>
            <th className="px-4 py-3 text-left border-b border-b-emerald-700 border-t border-t-gray-200 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </tbody>
      </table>
      {open && <ProductForm key={editingProduct?.id ?? "new"} open={open} setOpen={setOpen} product={editingProduct} onSaved={fetchProducts} />}
      { deletingProduct && <DeleteConfirmDialog deletingProduct={deletingProduct} setDeletingProduct={setDeletingProduct} deleteProduct={deleteProduct} />}
    </div>
  )
}

export default ProductTable