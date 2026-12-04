import { useEffect, useState } from "react";
import ProductRow from "./ProductRow";
import api from '../api/ProductApi';
import ProductForm from "./ProductForm";

const ProductTable = () => {

  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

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
  }
  
  return (
    <div>
      <h1 className="font-semibold mb-5 pl-3 text-xl text-white py-3 bg-slate-800">Products</h1>
      <table className="w-full">
        <thead>
          <tr>
            <th className="px-4 py-3 border-b-2 border-b-gray-300 border-t border-t-gray-200 text-left font-semibold">ID</th>
            <th className="px-4 py-3 text-left border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold">Name</th>
            <th className="px-4 py-3 text-left border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold">Category</th>
            <th className="px-4 py-3 text-right border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold w-40">Quantity in Stock</th>
            <th className="px-4 py-3 text-right border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold w-40">Unit Price</th>
            <th className="px-4 py-3 text-left border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold">Supplier</th>
            <th className="px-4 py-3 text-left border-b-2 border-b-gray-300 border-t border-t-gray-200 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} onEdit={handleEdit} />
          ))}
        </tbody>
      </table>
      {open && <ProductForm key={editingProduct?.id ?? "new"} open={open} setOpen={setOpen} product={editingProduct} onSaved={fetchProducts} />}
    </div>
  )
}

export default ProductTable