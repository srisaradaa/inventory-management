import Modal from '@mui/material/Modal';
import { useForm } from 'react-hook-form';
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
          className='bg-white flex flex-col'>
          <label htmlFor="name">Name</label>
          <input 
            type="text" 
            id="name"
            {...register("name", {
              required: "Name is Required",
            })}
            placeholder="Product Name"
          />
          {errors.name && <p className='text-sm text-red-600'>{errors.name.message}</p>}
          <label htmlFor="category">Category</label>
          <select
          {...register("category", {
            required: "Please select a category",
          })}
            id="category">
            <option value="">--Please choose an Option--</option>
            <option>ELECTRONICS</option>
            <option>GROCERY</option>
            <option>STATIONERY</option>
            <option>CLOTHES</option>
          </select>
          {errors.category && <p className='text-sm text-red-600'>{errors.category.message}</p>}
          <label htmlFor="quantity">Quantity in Stock</label>
          <input
            id='quantity'
            type="number"
            {...register("quantity", {
              required: "Quantity is Required",
              valueAsNumber: true,
              min: {
                value: 0,
                message: "Quantity cannot be negative",
              },
            })} 
          />
          {errors.quantity && <p className='text-sm text-red-600'>{errors.quantity.message}</p>}
          <label htmlFor="price">Unit Price</label>
          <input
            id='price'
            type="number"
            step="0.01"
            {...register("price", {
              required: "Price is Required",
              valueAsNumber: true,
              min: {
                value: 0.01,
                message: "Price must be greater than 0"
              },
            })} 
          />
          {errors.price && <p className='text-sm text-red-600'>{errors.price.message}</p>}
          <label htmlFor="supplier">Supplier</label>
          <input
            id='supplier'
            type="text"
            {...register("supplier", {
              required: "Supplier is Required",
            })} 
          />
          {errors.supplier && <p className='text-sm text-red-600'>{errors.supplier.message}</p>}
          <button type='submit'>Save</button>
        </form>
      </div>
    </Modal>
  )
}

export default ProductForm