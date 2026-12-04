const ProductRow = ({ product, onEdit }) => {
  return (
    <tr>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.id}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.name}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.category}</td>
      <td className="px-4 py-3 text-right border-b border-b-gray-200 w-40">{product.quantity}</td>
      <td className="px-4 py-3 text-right border-b border-b-gray-200 w-40">{Number(product.price).toFixed(2)}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">{product.supplier}</td>
      <td className="px-4 py-3 text-left border-b border-b-gray-200">
        <button
          onClick={() => onEdit(product)}
          className="bg-blue-500 rounded-sm px-3 py-1 text-white text-sm">
          Edit
        </button>
        <button className="bg-red-600 rounded-sm px-3 py-1 text-white text-sm">Delete</button>
      </td>
    </tr>
  )
}

export default ProductRow