import Modal from '@mui/material/Modal';
import { useForm } from 'react-hook-form';
import { FaRegEdit } from "react-icons/fa";
import { IoAddCircleOutline } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";
import api from '../api/ProductApi';

const ProductForm = ({ open, setOpen, product, onSaved }) => {

   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: product?.name ?? "",
      category: product?.category ?? "",
      quantity: product?.quantity ?? "",
      price: product?.price ?? "",
      supplier: product?.supplier ?? "",
    },
    mode: "onTouched" 
  })
  const onSubmit = (data) => {
    const request = product
      ? api.put(`/${product.id}`, data)
      : api.post("", data);
    request
      .then(() => {
        onSaved();
        setOpen(false);
      })
      .catch((error) => console.log(error));
  }
  const handleClose = () => {
      setOpen(false);
  };
  return (
    <Modal
      open={open}
      onClose={handleClose}
    >
      <div className='w-full h-full flex items-center justify-center'>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='bg-white flex flex-col py-5 px-6 relative w-96'>
          <button
            type='button'
            onClick={handleClose}
            className='absolute right-2 top-2 cursor-pointer'>
            <IoIosClose className='w-9 h-9 text-emerald-700'/>
          </button>
          <h1 className='font-bold text-xl text-emerald-700 flex items-center gap-3 justify-center'>
            {product ? <FaRegEdit /> : <IoAddCircleOutline />}
            {product ? "Edit Product" : "Add Product"}
          </h1>
          <hr className='text-gray-400 mt-1 mb-3'/>
          <label
            className='font-semibold text-[17px]'
            htmlFor="name">
            Name <span className='text-red-600'>*</span>
          </label>
          <input
            className='mt-1 px-3 py-1 shadow-md border-solid border border-gray-500 rounded-sm mb-2 outline-0 focus:border-emerald-600'
            type="text" 
            id="name"
            {...register("name", {
              required: "*Name is Required",
            })}
          />
          {errors.name && <p className='text-sm text-red-600 mb-4'>{errors.name.message}</p>}
          <label
            className='font-semibold text-[17px]' 
            htmlFor="category">
            Category <span className='text-red-600'>*</span>
          </label>
          <select
            className='mt-1 px-3 py-1 shadow-md border-solid border border-gray-500 rounded-sm mb-2 outline-0 focus:border-emerald-600'
            {...register("category", {
              required: "*Please select a category",
            })}
            id="category">
            <option value="">--Please choose an Option--</option>
            <option>ELECTRONICS</option>
            <option>GROCERY</option>
            <option>STATIONERY</option>
            <option>CLOTHES</option>
          </select>
          {errors.category && <p className='text-sm text-red-600 mb-4'>{errors.category.message}</p>}
          <label
            className='font-semibold text-[17px]' 
            htmlFor="quantity">
            Quantity in Stock <span className='text-red-600'>*</span>
          </label>
          <input
            className='mt-1 px-3 py-1 shadow-md border-solid border border-gray-500 rounded-sm mb-2 outline-0 focus:border-emerald-600'
            id='quantity'
            type="number"
            {...register("quantity", {
              required: "*Quantity is Required",
              valueAsNumber: true,
              min: {
                value: 0,
                message: "Quantity cannot be negative",
              },
            })} 
          />
          {errors.quantity && <p className='text-sm text-red-600 mb-4'>{errors.quantity.message}</p>}
          <label
            className='font-semibold text-[17px]' 
            htmlFor="price">
            Unit Price <span className='text-red-600'>*</span>
          </label>
          <input
            className='mt-1 px-3 py-1 shadow-md border-solid border border-gray-500 rounded-sm mb-2 outline-0 focus:border-emerald-600'
            id='price'
            type="number"
            step="0.01"
            {...register("price", {
              required: "*Price is Required",
              valueAsNumber: true,
              min: {
                value: 0.01,
                message: "Price must be greater than 0"
              },
            })} 
          />
          {errors.price && <p className='text-sm text-red-600 mb-4'>{errors.price.message}</p>}
          <label
            className='font-semibold text-[17px]'
            htmlFor="supplier">
            Supplier <span className='text-red-600'>*</span>
          </label>
          <input
            className='mt-1 px-3 py-1 shadow-md border-solid border border-gray-500 rounded-sm mb-2 outline-0 focus:border-emerald-600'
            id='supplier'
            type="text"
            {...register("supplier", {
              required: "*Supplier is Required",
            })} 
          />
          {errors.supplier && <p className='text-sm text-red-600 mb-4'>{errors.supplier.message}</p>}
          <button
            className='bg-emerald-700 rounded-md mt-3 mb-4 py-2 text-white cursor-pointer'
            type='submit'>
            Save
          </button>
        </form>
      </div>
    </Modal>
  )
}

export default ProductForm