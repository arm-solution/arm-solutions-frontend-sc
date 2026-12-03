import { useEffect, useState } from 'react';
import '../../../customs/css/RequestTable.css';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Loading from '../../../components/loading-spinner/Loading';
import { getAllUsersWithPagination } from '../../../store/features/userSlice';
import { getPositionByDepartmentID } from '../../../customs/global/manageObjects';
import { getDepartmentLoggedIn } from '../../../customs/global/manageLocalStorage'; 

const OvertimeReview = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { paginatedUser, loading } = useSelector((state) => state.users);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  // Fetch data when component mounts or when page/search changes
  useEffect(() => {
    dispatch(getAllUsersWithPagination({ page, limit, search }));
  }, [dispatch, page]);

  // Handle search button click
  const handleSearch = () => {
    setPage(1); // reset to first page when searching
    dispatch(getAllUsersWithPagination({ page: 1, limit, search }));
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= paginatedUser?.totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="request-table">
      <div className="request-table-panel">
        <div className="request-table-heading">
          <h5>Overtime Review</h5>
        </div>

        <div className="request-table-body">
          {/* 🔍 Search Section */}
          <div className="request-table-toolbar">
            <div className="request-table-search">
              <input
                type="text"
                className="request-table-search-input"
                aria-label="Search by name or email"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                className="request-table-search-button"
                type="button"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </div>

          {/* 📋 Table Section */}
          <div className="request-table-scroll">
            {loading ? (
              <div className="text-center py-5">
                <Loading />
              </div>
            ) : (
              <table className="request-table-grid" role="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Employee ID</th>
                    <th className="request-table-action-cell">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedUser?.data?.length > 0 ? (
                    paginatedUser.data.map((user) => (
                      <tr key={user.id}>
                        <td>{`${user.firstname} ${user.middlename ? user.middlename[0] + '.' : ''} ${user.lastname}`}</td>
                        <td>{user.email}</td>
                        <td>{user.employee_id}</td>
                        <td className="request-table-action-cell">
                          <button
                            className="request-table-view-button"
                            onClick={() => navigate(`/${getPositionByDepartmentID(getDepartmentLoggedIn())}/common/overtime-records/${user.id}`)}
                          >
                            View Request
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="request-table-empty">
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination Section */}
          {!loading && paginatedUser && (
            <div className="request-table-footer">
              <span className="request-table-summary">
                Showing {(page - 1) * limit + 1}–
                {Math.min(page * limit, paginatedUser.total)} of{' '}
                {paginatedUser.total} entries
              </span>

              <ul className="request-table-pagination">
                <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page - 1)}
                  >
                    Previous
                  </button>
                </li>

                {[...Array(paginatedUser.totalPages)].map((_, idx) => (
                  <li
                    key={idx}
                    className={`page-item ${page === idx + 1 ? 'active' : ''}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(idx + 1)}
                    >
                      {idx + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    page === paginatedUser.totalPages ? 'disabled' : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => handlePageChange(page + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OvertimeReview;
