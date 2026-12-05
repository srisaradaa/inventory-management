const ProductRow = ({ product, onEdit, onDelete }) => {
  return (
    <tr className="hover:bg-emerald-50">
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.name}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.category}</td>
      <td className="px-4 py-3 text-right border-b border-b-gray-200 w-40">{product.quantity}</td>
      <td className="px-4 py-3 text-right border-b border-b-gray-200 w-40">{Number(product.price).toFixed(2)}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.supplier}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">
        <button
          onClick={() => onEdit(product)}
          className="border-2 border-emerald-700 rounded-sm px-3 py-1 text-sm mr-2 text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer">
          Edit
        </button>
        <button
          onClick={() => onDelete(product)}
          className="border-2 border-red-600 text-red-700 rounded-sm px-3 py-1 text-sm hover:bg-red-50 transition-colors cursor-pointer">
          Delete
        </button>
      </td>
    </tr>
  )
}
export default ProductRow