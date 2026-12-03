import React, { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Modal } from 'bootstrap/dist/js/bootstrap.bundle.min'
import { FiChevronLeft, FiChevronRight, FiEye, FiPackage, FiPlus, FiSearch, FiTrash2 } from 'react-icons/fi'
import { deleteConfirmation } from '../../../../customs/global/alertDialog'
import { getAllProducts, deleteProduct } from '../../../../store/features/productSlice'
import ProductsFormModal from '../../../../components/modals-forms/products-form/ProductFormModal'
import '../../../../customs/css/DataTable.css'
import './Products.css'

const Client = () => {
  const modalRef = useRef(null)
  const dispatch = useDispatch()

  const LIMIT = 15

  const [selectedProduct, setSelectedProduct] = useState({
    name: '',
    description: '',
    sku: '',
    stock_quantity: '',
    base_price: '',
    category_id: ''
  })

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  // 🔥 get paginated response from redux
  const {
    allProducts,
    page: currentPage = 1,
    loading
  } = useSelector(state => state.products)

  // 🔥 FETCH DATA BASED ON PAGE + SEARCH
  useEffect(() => {
    dispatch(
      getAllProducts({
        page,
        limit: LIMIT,
        search
      })
    )
  }, [dispatch, page])


  useEffect(() => {
    console.log("data recieved ", allProducts)
  }, [allProducts])
  

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Description', accessor: 'description' },
    { header: 'SKU', accessor: 'sku' },
    { header: 'Quantity', accessor: 'stock_quantity' },
    { header: 'Base Price', accessor: 'base_price' },
    { header: 'Category', accessor: 'category_name' }
  ]

  const handleNext = () => {
    if (page < allProducts.totalPages) setPage(prev => prev + 1)
  }

  const handlePrev = () => {
    if (page > 1) setPage(prev => prev - 1)
  }

  const handleView = (product) => {
    const modal = new Modal(modalRef.current)
    setSelectedProduct(product)
    modal.show()
  }

  const handleDelete = (id) => {
    deleteConfirmation({}, async () => {
      const { payload } = await dispatch(deleteProduct(id))
      if (payload?.affectedRows > 0) {
        dispatch(getAllProducts({ page, limit: LIMIT, search }))
        return true
      }
      return false
    })
  }

  const handleSearch = async() => {
    if(search) {
      await dispatch(getAllProducts({ page, limit: LIMIT, search }))
    } else {
      console.error("Need to fill up the search input")
    }
  }

  const addProductModal = () => {
    const modal = new Modal(modalRef.current)
    setSelectedProduct({
      name: '',
      description: '',
      sku: '',
      stock_quantity: '',
      base_price: '',
      category_id: ''
    })
    modal.show()
  }

  return (
    <>
      <div className="products-page">
        <section className="data-table" aria-labelledby="products-title">
          <header className="data-table-header">
            <div className="products-heading">
              <span className="products-heading-icon" aria-hidden="true"><FiPackage /></span>
              <h2 id="products-title">Product Management</h2>
            </div>
            <div className="data-table-controls">
              <div className="products-search">
                <FiSearch aria-hidden="true" />
                <input
                  type="text"
                  className="data-table-input"
                  placeholder="Search products…"
                  aria-label="Search products by name, SKU, category, or description"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1) // 🔥 reset page on search
                  }}
                />
              </div>
              <button type="button" className="products-search-button" onClick={handleSearch}>
                Search
              </button>
              <button type="button" className="data-table-add" onClick={addProductModal}>
                <FiPlus aria-hidden="true" /> Add Product
              </button>
            </div>
          </header>

          <div className="data-table-scroll" role="region" aria-label="Products table" tabIndex={0}>
            <table className="data-table-grid">
              <thead>
                <tr>
                  {columns.map(col => (
                    <th scope="col" key={col.accessor} data-column={col.accessor}>{col.header}</th>
                  ))}
                  <th scope="col" className="data-table-action-cell">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allProducts?.data?.map(item => (
                  <tr key={item.id} className={item.stock_quantity === 0 ? 'table-danger' : ''}>
                    {columns.map(col => (
                      <td key={col.accessor} data-column={col.accessor}><span>{item[col.accessor]}</span></td>
                    ))}
                    <td className="data-table-action-cell">
                      <div className="data-table-actions" role="group" aria-label="Product actions">
                        <button
                          type="button"
                          className="data-table-details"
                          onClick={() => handleView(item)}
                        >
                          <FiEye aria-hidden="true" /> Details
                        </button>
                        <button
                          type="button"
                          className="data-table-delete"
                          onClick={() => handleDelete(item.id)}
                        >
                          <FiTrash2 aria-hidden="true" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && allProducts?.data.length === 0 && (
                  <tr>
                    <td colSpan={columns.length + 1} className="data-table-empty">
                      No data found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* 🔥 SERVER-SIDE PAGINATION */}
          <div className="data-table-pagination" role="navigation" aria-label="Product pages">
            <button
              type="button"
              onClick={handlePrev}
              disabled={page === 1}
            >
              <FiChevronLeft aria-hidden="true" /> Previous
            </button>

            <span className="products-page-count">
              Page {page} of {allProducts.totalPages}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={page === allProducts.totalPages}
            >
              Next <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      <ProductsFormModal
        modalRef={modalRef}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />
    </>
  )
}

export default Client
