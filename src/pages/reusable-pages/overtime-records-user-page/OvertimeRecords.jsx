import { useState, useEffect } from 'react';
import './OvertimeRecords.css';
import OvertimeTableStatus from '../../../components/table-overtime-status/OvertimeTableStatus';
import { useParams } from 'react-router-dom';
import { isDepartmentAllowed } from '../../../customs/global/manageLocalStorage';
import { getLoggedInID } from '../../../customs/global/manageLocalStorage';
import { logout } from '../../../customs/global/manageLocalStorage';


const OvertimeRecords = () => {
  const [activeTab, setActiveTab] = useState('for-approval');
  const { userId } = useParams();

  // Define allowed departments for each tab
  const departmentAccess = {
    'for-approval': [1, 2], // Admin + HR
    'engineering-review': [6], // Engineering Dept
    'rejected': [], // everyone can view
    'approved': [], // everyone can view
  };

  // if the userid is change it will auto logout on the specific department
  useEffect(() => {
    if(isDepartmentAllowed([14, 11, 10, 9, 8, 7, 5, 4, 3])) {
      if(parseInt(userId) !== parseInt(getLoggedInID())) {
        alert("You are not allowed to access this");
        logout();
        return;
      }
    }
  }, [userId])
  

  return (
    <div className="overtime-records">
      <header className="overtime-records-header">
        <h2>Overtime Request Records</h2>
        <ul className="overtime-tabs" role="tablist" aria-label="Overtime status">
          <li role="presentation">
            <button
              className={`overtime-tab ${activeTab === 'for-approval' ? 'active' : ''}`}
              onClick={() => setActiveTab('for-approval')}
            >
              For Approval
            </button>
          </li>
          <li role="presentation">
            <button
              className={`overtime-tab ${activeTab === 'engineering-review' ? 'active' : ''}`}
              onClick={() => setActiveTab('engineering-review')}
            >
              For Engineering Review
            </button>
          </li>
          <li role="presentation">
            <button
              className={`overtime-tab ${activeTab === 'rejected' ? 'active' : ''}`}
              onClick={() => setActiveTab('rejected')}
            >
              Rejected
            </button>
          </li>
          <li role="presentation">
            <button
              className={`overtime-tab ${activeTab === 'approved' ? 'active' : ''}`}
              onClick={() => setActiveTab('approved')}
            >
              Approved
            </button>
          </li>
        </ul>
      </header>

      <div>
        {activeTab === 'for-approval' && (
          <OvertimeTableStatus
            status="for approval"
            userId={userId}
            canApprove={isDepartmentAllowed(departmentAccess['for-approval'])}
            canEdit={false}
          />
        )}

        {activeTab === 'engineering-review' && (
          <OvertimeTableStatus
            status="for engineering review"
            userId={userId}
            canApprove={isDepartmentAllowed(departmentAccess['engineering-review'])}
            canEdit={false}
          />
        )}

        {activeTab === 'rejected' && (
          <OvertimeTableStatus
            status="rejected"
            userId={userId}
            canApprove={false}
            canEdit={true}
          />
        )}

        {activeTab === 'approved' && (
          <OvertimeTableStatus
            status="approved"
            userId={userId}
            canApprove={false}
            canEdit={false}
          />
        )}
      </div>
    </div>
  );
};

export default OvertimeRecords;
