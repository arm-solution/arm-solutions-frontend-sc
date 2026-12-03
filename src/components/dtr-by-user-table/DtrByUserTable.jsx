import { useState, useRef } from 'react';
import { formatDateReadable } from '../../customs/global/manageDates';
import DtrDetailsModal from '../modals-forms/dtr-details/DtrDetailsModal';
import { Modal } from 'bootstrap/dist/js/bootstrap.bundle.min';
import '../../customs/css/UserRecordTable.css';
import './DtrByUser.css';
import DtrRemarks from '../modals-forms/dtr-remarks-approval-modal/DtrRemarks';

const DtrByUserTable = (props) => {
  const modalRef = useRef(null);
  const modalForApproval = useRef(null);

  const [selectedDtr, setSelectedDtr] = useState(null);


  const handleView = (dtr) => {
    if(dtr) {
      const modalElement = modalRef.current;
      const modal = new Modal(modalElement);
      setSelectedDtr(dtr);

      modal.show()
    } else {
      console.error("No DTR selected!");
    }
  };

  // handle approval
  const handleApproval = async (event, dtr) => {
    event.preventDefault();
    
    if(dtr) {
      const modalElement = modalForApproval.current;
      const modal = new Modal(modalElement);
      setSelectedDtr(dtr);

      modal.show()
    } else {
      console.error("No DTR selected!");
    }
  }


  return (
    <>
      <DtrDetailsModal selectedDtr={selectedDtr} modalRef={modalRef} />
      <DtrRemarks modalDtrRemarks={modalForApproval} selectedDtr={selectedDtr} userId={props.userId} department='hr' status='for approval' dateRangeStatus={props.dateRangeStatus} />

      <section className="user-record-table dtr-user-table" aria-label="Daily time records">
        <header className="user-record-heading">
          <h2>DTR</h2>
          <p>
            From{' '}
            <b>{`${props.dateRangeStatus?.date_start ? formatDateReadable(props.dateRangeStatus?.date_start) : '---'}  to ${props.dateRangeStatus?.date_end ? formatDateReadable(props.dateRangeStatus?.date_end) : '---'}`}</b>
          </p>
        </header>

        <div className="user-record-scroll">
          <table className="user-record-grid">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time In</th>
                <th>Time Out</th>
                <th className="user-record-number">Total Hours</th>
                <th>Status</th>
                <th className="dtr-user-action-cell">Actions</th>
              </tr>
            </thead>
            {props.dtrWithDateRange.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan="6" className="user-record-empty">
                    No Data Found
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {props.dtrWithDateRange.map(d => (
                  <tr key={d.id} className={d?.total_hours < 8 ? 'user-record-short' : ''}>
                    <td>{d?.shift_date ? formatDateReadable(d?.shift_date) : 'No data available'}</td>
                    <td>{d?.time_in}</td>
                    <td>{d?.time_out}</td>
                    <td className="user-record-number">{d?.total_hours || 0}</td>
                    <td>
                      {d?.status === 'for approval' ? (
                        <span className="user-record-status user-record-status--pending">{d?.status}</span>
                      ) : d?.status === 'approved' ? (
                        <span className="user-record-status user-record-status--approved">{d?.status}</span>
                      ) : (
                        <span className="user-record-status user-record-status--other">{d?.status}</span>
                      )}
                    </td>
                    <td className="dtr-user-action-cell">
                      <div className="dtr-user-actions">
                        <button className="dtr-user-view" onClick={() => handleView(d)}>
                          View
                        </button>
                        {d?.status !== 'approved' && (
                          <button
                            className="dtr-user-approval"
                            onClick={(e) => handleApproval(e, d)}
                          >
                            Approval
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </section>
    </>
  );
};

export default DtrByUserTable;
