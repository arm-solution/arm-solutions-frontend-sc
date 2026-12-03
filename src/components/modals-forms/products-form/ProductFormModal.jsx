import React, { useState, useRef, useEffect } from 'react'
import { FiPackage } from 'react-icons/fi'
import './ProductsForm.css'
import productIcon from './../../../assets/images/product.png'
import { useSelector, useDispatch } from 'react-redux';
import imageBroken from './../../../assets/images/brokenImage.png';
import { addNewProduct, updateProduct, getAllProducts } from '../../../store/features/productSlice';
import { errorDialog, successDialog } from '../../../customs/global/alertDialog';
import { unwrapResult } from '@reduxjs/toolkit';
import { getAllCategory } from '../../../store/features/categorySlice';

const ProductsFormModal = ({modalRef, selectedProduct, setSelectedProduct }) => {
  const dispatch = useDispatch();

  const { _getAllcategory } = useSelector(state => state.categories);

  const handleInputChange = (e) => {
    setSelectedProduct({
      ...selectedProduct,
      [e.target.name]: e.target.value,
    });
  };


  useEffect(() => {
    dispatch(getAllCategory());
  }, [])
  

  const saveUpdateProduct = async () => {
    if (
        selectedProduct.name === '' ||
        selectedProduct.description === '' ||
        selectedProduct.sku === '' ||
        selectedProduct.stock_quantity === '' ||
        selectedProduct.base_price === ''
    ) {
        errorDialog('All fields are required');
        return;
    }

    try {
        let actionResult;
        
        if (selectedProduct.id) {
          const { category_name, ...dataToUpdate } = selectedProduct
            actionResult = await dispatch(updateProduct([dataToUpdate]));
        } else {
            actionResult = await dispatch(addNewProduct([selectedProduct]));
        }
        
        const result = unwrapResult(actionResult);
        if (result.success) {
            successDialog(selectedProduct.id ? 'Updated Successfully' : 'New Product Added');
            dispatch(getAllProducts());
        } else {
            errorDialog(selectedProduct.id ? 'Failed to Update Product' : 'Failed to Add Product');
        }
    } catch (error) {
        errorDialog('An unexpected error occurred');
    }
};


  return (
    <div
      className="modal fade product-form-modal"
      ref={modalRef}
      tabIndex="-1"
      aria-labelledby="product-form-title"
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <div className="product-form-heading">
              <span className="product-form-icon" aria-hidden="true"><FiPackage /></span>
              <h2 className="modal-title" id="product-form-title">
                {selectedProduct?.id ? 'Product Details' : 'Add Product'}
              </h2>
            </div>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
          </div>

          <div className="modal-body">
            <div className="product-form-field product-form-field-half">
              <label htmlFor="product-form-name">Product Name</label>
              <input
                id="product-form-name"
                type="text"
                name="name"
                value={selectedProduct?.name || ''}
                className="form-control"
                onChange={(e) => handleInputChange(e)}
              />
            </div>
            <div className="product-form-field product-form-field-half">
              <label htmlFor="product-form-category">Category</label>
              <select
                id="product-form-category"
                name="category_id"
                value={selectedProduct?.category_id || ''}
                className="form-select"
                onChange={(e) => handleInputChange(e)}
              >
                <option value="" disabled>Select Category</option>
                {_getAllcategory.map(data => (
                  <option value={data.id} key={data.id}>{data.name}</option>
                ))}
              </select>
            </div>
            <div className="product-form-field product-form-field-wide">
              <label htmlFor="product-form-description">Description</label>
              <input
                id="product-form-description"
                type="text"
                name="description"
                value={selectedProduct?.description || ''}
                className="form-control"
                onChange={(e) => handleInputChange(e)}
              />
            </div>
            <div className="product-form-field product-form-field-sku">
              <label htmlFor="product-form-sku">SKU</label>
              <input
                id="product-form-sku"
                type="text"
                name="sku"
                value={selectedProduct?.sku || ''}
                className="form-control"
                onChange={(e) => handleInputChange(e)}
              />
            </div>
            <div className="product-form-field">
              <label htmlFor="product-form-quantity">Stock Quantity</label>
              <input
                id="product-form-quantity"
                type="number"
                name="stock_quantity"
                value={selectedProduct?.stock_quantity || ''}
                className="form-control"
                onChange={(e) => handleInputChange(e)}
              />
            </div>
            <div className="product-form-field">
              <label htmlFor="product-form-price">Base Price</label>
              <input
                id="product-form-price"
                type="number"
                name="base_price"
                value={selectedProduct?.base_price || ''}
                className="form-control"
                onChange={(e) => handleInputChange(e)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" className="btn btn-primary" onClick={saveUpdateProduct}>
              {selectedProduct?.id ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsFormModal
