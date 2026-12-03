import { formatDateReadable, formatDateTime, formatDateTimeReadableAlp  } from '../../customs/global/manageDates';
import '../../customs/css/UserRecordTable.css';

const OvertimeTablePerUser = (props) => {

  // 🔥 FIX: data is already an array
  const data = props._getOtByUserId || [];

  return (
    <section className="user-record-table" aria-label="Overtime">
      <header className="user-record-heading">
        <h2>Overtime</h2>
        <p>
          From{' '}
          <b>
            {`${props.dateRangeStatus?.date_start
              ? formatDateReadable(props.dateRangeStatus?.date_start)
              : '---'} to ${props.dateRangeStatus?.date_end
              ? formatDateReadable(props.dateRangeStatus?.date_end)
              : '---'}`}
          </b>
        </p>
      </header>

      <div className="user-record-scroll">
        <table className="user-record-grid">
          <thead>
            <tr>
              <th>Date/Time Start</th>
              <th>Date/Time End</th>
              <th className="user-record-number">Total Hours</th>
              <th className="user-record-number">Payable hrs.</th>
              <th>Status</th>
            </tr>
          </thead>

          {data.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan="5" className="user-record-empty">
                  No Data Found
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {data.map(e => (
                <tr key={e.id} className={e?.total_hours < 8 ? 'user-record-short' : ''}>
                  <td>{e?.ot_date_time_start ? formatDateTimeReadableAlp(e.ot_date_time_start) : '---'}</td>
                  <td>{e?.ot_date_time_end ? formatDateTimeReadableAlp(e.ot_date_time_end) : '---'}</td>
                  <td className="user-record-number">{e?.total_hours || 0}</td>
                  <td className="user-record-number">{e?.hrs_payable || 0}</td>
                  <td>
                    {e?.status === 'for approval' ? (
                      <span className="user-record-status user-record-status--pending">{e.status}</span>
                    ) : e?.status === 'approved' ? (
                      <span className="user-record-status user-record-status--approved">{e.status}</span>
                    ) : (
                      <span className="user-record-status user-record-status--other">{e.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>
    </section>
  );
};

export default OvertimeTablePerUser;
