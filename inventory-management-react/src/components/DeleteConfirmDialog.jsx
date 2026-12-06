import Modal from '@mui/material/Modal';
import { FaQuestionCircle } from "react-icons/fa";

const DeleteConfirmDialog = ({ deletingProduct, setDeletingProduct, deleteProduct }) => {
  const handleClose = () => {
    setDeletingProduct(null);
  }
  return (
    <Modal
      open={deletingProduct != null}
      onClose={handleClose}>
      <div className='w-full h-full flex items-center justify-center'>
        <div className='bg-white px-7 pt-9 pb-7 rounded-md shadow-md flex flex-col items-center'>
          <FaQuestionCircle className='text-emerald-800 w-15 h-15 mb-6' />
          <h1 className='font-semibold text-lg text-emerald-800'>Are you sure you want to delete "{deletingProduct.name}"?</h1>
          <div className='mt-6 justify-center flex gap-5'>
            <button
              className='border-2 border-emerald-700 text-sm rounded-sm px-6 py-1 hover:bg-gray-100'
              onClick={handleClose}>
              No
            </button>
            <button 
              className='border-red-700 border-2  hover:bg-red-700 hover:text-white px-6 py-2 rounded-sm text-sm transition-colors duration-200' 
              onClick={() => deleteProduct(deletingProduct)}>
              Yes, delete
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default DeleteConfirmDialog