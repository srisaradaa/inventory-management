import { useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { Oval } from 'react-loader-spinner';
import ProductRow from "./ProductRow";
import api from '../api/ProductApi';
import ProductForm from "./ProductForm";
import DeleteConfirmDialog from "./DeleteConfirmDialog";

const ProductTable = () => {

  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    api.get("", {
      headers: {
        Accept: "application/json"
      }
    }).then((response) => setProducts(response.data))
    .catch((error) => console.log(error))
    .finally(() => setLoading(false));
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

  const saveInputText = (event) => {
    setInputText(event.target.value);
  }

  const searchProducts = () => {
    setLoading(true);
    api.get("", {
      params: {
        name: inputText
      }
    })
    .then((response) => {
      setProducts(response.data)
  })
    .catch((error) => console.log(error))
    .finally(() => setLoading(false));
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      searchProducts();
    }
  }
  
  return (
    <div className="pb-6">
      <h1 className="font-semibold pl-3 text-xl text-white py-3 w-full bg-emerald-800">Products</h1>
      <div className="flex justify-between px-3 py-5">
        <button
          onClick={handleAdd}
          className="bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center gap-1 cursor-pointer">
          <IoMdAdd className="text-lg"/>
          Add Product
        </button>
        <div className="flex items-center border-2 border-emerald-600 rounded-sm ">
          <input
            className="px-3 py-2 outline-0 w-85 h-full"
            onChange={saveInputText}
            value={inputText}
            onKeyDown={handleKeyDown}
            type="text"
            placeholder="Search"/>
          <button
            className="border-l bg-emerald-50 border-l-emerald-600 h-full px-2 py-1 cursor-pointer"
            onClick={searchProducts}>
            <FaSearch />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center gap-3 py-16">
          <Oval
            height="60"
            width="60"
            color="#047857"
            secondaryColor="#a7f3d0"
            ariaLabel="oval-loading"
          />
          <p className="text-gray-500">Loading products. The server may take a moment to wake up.</p>
        </div>
      ) : (
        <>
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
          {products.length === 0 && (
            <p className="text-center mt-5 text-gray-500">No Products Found.</p>
          )}
        </>
      )}

      {open && <ProductForm key={editingProduct?.id ?? "new"} open={open} setOpen={setOpen} product={editingProduct} onSaved={fetchProducts} />}
      {deletingProduct && <DeleteConfirmDialog deletingProduct={deletingProduct} setDeletingProduct={setDeletingProduct} deleteProduct={deleteProduct} />}
    </div>
  )
}

export default ProductTable