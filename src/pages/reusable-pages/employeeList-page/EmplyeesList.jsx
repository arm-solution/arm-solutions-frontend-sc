import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from 'bootstrap/dist/js/bootstrap.bundle.min';
import { getAllUsersWithPagination, deleteUser } from '../../../store/features/userSlice';
import { deleteConfirmation } from '../../../customs/global/alertDialog';
import EmployeesForm from './../../../components/modals-forms/employees-form/EmployeesForm'
import '../../../customs/css/DataTable.css';
import './Employees.css';

const EmployeesList = () => {
  const dispatch = useDispatch();
  const modalRef = useRef(null);
  
  const { 
    paginatedUser, 
    loading = false,
  } = useSelector((state) => state.users);

  const employees = paginatedUser.data || [];
  const total = paginatedUser.total || 0;
  const totalPages = paginatedUser.totalPages || 1;

  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const limit = 10;

  // Fetch employees on mount and when dependencies change
  useEffect(() => {
    dispatch(getAllUsersWithPagination({ page, limit, search: activeSearch }));
  }, [dispatch, page, activeSearch]);

  // Search handler - triggered by button click
  const handleSearch = useCallback(() => {
    setActiveSearch(searchInput);
    setPage(1);
  }, [searchInput]);

  // Handle Enter key press for search
  const handleSearchKeyPress = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  // Clear search handler
  const handleClearSearch = useCallback(() => {
    setSearchInput('');
    setActiveSearch('');
    setPage(1);
  }, []);

  // Pagination handler
  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  // Modal handlers
  const handleView = useCallback((employee) => {
    setSelectedUser(employee);
    const modal = new Modal(modalRef.current);
    modal.show();
  }, []);

  const handleAdd = useCallback(() => {
    setSelectedUser(null);
    const modal = new Modal(modalRef.current);
    modal.show();
  }, []);

  // Delete handler with confirmation
  const handleDelete = useCallback(async (id) => {
    deleteConfirmation(
      {
        title: "Delete Employee",
        text: "Are you sure you want to delete this employee?",
        icon: "warning",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel",
        deleteTitle: "Deleting...",
        deleteText: "Please wait",
        successTitle: "Deleted!",
        successText: "Employee has been deleted successfully."
      },
      async () => {
        const { payload } = await dispatch(deleteUser(id));
        const result = payload?.affectedRows > 0;
        
        if (result) {
          dispatch(getAllUsersWithPagination({ page, limit, search: activeSearch }));
        }
        
        return result;
      }
    );
  }, [dispatch, page, activeSearch]);

  // Calculate pagination range
  const maxVisiblePages = 5;
  const startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  const adjustedStartPage = Math.max(1, endPage - maxVisiblePages + 1);

  return (
    <div className="employees-container">

      <section className="data-table employees-panel" aria-labelledby="employee-list-heading">
        <header className="data-table-header employees-heading">
          <h2 id="employee-list-heading">Employee List</h2>
          <button 
            className="data-table-add"
            onClick={handleAdd}
            disabled={loading}
          >
            Add Employee
          </button>
        </header>

        <div>
          {/* Search and Info Row */}
          <div className="employees-toolbar">
            <div className="employees-search">
              <input
                type="text"
                className="data-table-input"
                aria-label="Search employees"
                placeholder="Search employees..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                disabled={loading}
              />
              <button
                className="employees-search-button"
                onClick={handleSearch}
                disabled={loading}
              >
                Search
              </button>
              {activeSearch && (
                <button
                  className="employees-clear-button"
                  onClick={handleClearSearch}
                  disabled={loading}
                  title="Clear search"
                >
                  Clear
                </button>
              )}
            </div>
            <small className="employees-count">
              Showing {employees.length} of {total} employees
              {activeSearch && <span> (filtered)</span>}
            </small>
          </div>

          {/* Loading Spinner */}
          {loading ? (
            <div className="employees-loading">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <>
              {/* Table */}
              <div className="data-table-scroll">
                <table className="data-table-grid">
                  <thead>
                    <tr>
                      <th>Employee ID</th>
                      <th>Full name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th className="data-table-action-cell">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.length > 0 ? (
                      employees.map((employee) => (
                        <tr key={employee.id}>
                          <td className="employees-id">{employee.employee_id}</td>
                          <td>
                            <span className="employees-name">{employee.firstname} {employee.middlename} {employee.lastname}</span>
                            <small className="employees-nickname">({employee.nickname})</small>
                          </td>
                          <td>{employee.email}</td>
                          <td>
                            <span className="employees-department">
                              {employee.department_name}
                            </span>
                          </td>
                          <td className="data-table-action-cell">
                            <div className="data-table-actions">
                              <button
                                className="data-table-details"
                                onClick={() => handleView(employee)}
                                title="View/Edit"
                              >
                                Edit
                              </button>
                              <button
                                className="data-table-delete"
                                onClick={() => handleDelete(employee.id)}
                                title="Delete"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="data-table-empty">
                          {activeSearch
                            ? "No employees found matching your search"
                            : "No employees found"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div role="navigation" aria-label="Employee pagination" className="data-table-pagination">
                  <ul className="employees-pagination">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 1 || loading}
                      >
                        Previous
                      </button>
                    </li>
                    
                    {Array.from(
                      { length: endPage - adjustedStartPage + 1 }, 
                      (_, i) => adjustedStartPage + i
                    ).map((pageNum) => (
                      <li key={pageNum} className={`page-item ${page === pageNum ? 'active' : ''}`}>
                        <button 
                          className="page-link" 
                          onClick={() => handlePageChange(pageNum)}
                          disabled={loading}
                        >
                          {pageNum}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(page + 1)}
                        disabled={page === totalPages || loading}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Employee Form Modal - Import your EmployeesForm component */}
      <EmployeesForm modalRef={modalRef} selectedUser={selectedUser} />
    </div>
  );
};

export default EmployeesList;
