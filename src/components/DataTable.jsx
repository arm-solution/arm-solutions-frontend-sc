import React, { useState } from 'react';
import './../customs/css/Table.css';
import './../customs/css/DataTable.css';

const DataTable = (props) => {
 
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

// Defensive defaults
  const safeData = Array.isArray(props.data) ? props.data : [];
  const safeColumns = Array.isArray(props.columns) ? props.columns : [];

  const getIndex = () => {
    const perPage = parseInt(props.perPage, 10) || 10;
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    return { start: startIndex, end: endIndex };
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Combine first + last name safely
  const combinedData = safeData.map(d => ({
    ...d,
    fullname:
      d.firstname && d.lastname ? `${d.firstname} ${d.lastname}` : d.fullname,
  }));

  const filteredData = combinedData.filter(d =>
    safeColumns.some(column =>
      (d[column.accessor] ?? "")
        .toString()
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / (parseInt(props.perPage, 10) || 10));

    const handlePrevPage = () => {
        setCurrentPage(prevPage => Math.max(prevPage - 1, 1));
    };
    
    const handleNextPage = () => {
        setCurrentPage(prevPage => Math.min(prevPage + 1, totalPages));
    };


  return (
    <div className="data-table">
      <div className="data-table-header">
        <b>{ props.tableLabel ? props.tableLabel : 'Records'}</b>
        <div className="data-table-controls">
          { props.showAddButtonAndSearchInput.searchInput && (
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="data-table-input"
            />
          )}

          {props.showAddButtonAndSearchInput.showDateInputSearch && (
            <input type="date" className="data-table-input" />
          )}

          {props.showAddButtonAndSearchInput.addButton && (
            <button type="button" className="data-table-add" onClick={props.addData}>
              Add
            </button>
          )}
        </div>
      </div>

      <div className="data-table-scroll">
        <table className="data-table-grid">
          <thead className={props.headerColor ?  props.headerColor : ''}>
            <tr>
              { props.columns.map((head, index ) => (<th key={index} >{head.header}</th>)) }
              <th className="data-table-action-cell">Actions</th>
            </tr>
          </thead>
          <tbody>
            { filteredData.slice(getIndex().start, getIndex().end).map((row, rowIndex) => (
              <tr key={rowIndex}>
                {props.columns.map((column, colIndex) => (
                  <td key={colIndex}>{row[column.accessor]}</td>
                ))}
                <td className="data-table-action-cell">
                  <div className="data-table-actions" role="group" aria-label="Record actions">
                    <button className="data-table-details" onClick={() => props.actions.handleView(row)}>Details</button>
                    {props.deleteAccess && (
                      <button className="data-table-delete" onClick={() =>  props.actions.handleDelete(row.id)}>Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      { filteredData.length === 0 && (<p className="data-table-empty">No Data Found</p>)}

      <div className="data-table-pagination">
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  )
}

export default DataTable
