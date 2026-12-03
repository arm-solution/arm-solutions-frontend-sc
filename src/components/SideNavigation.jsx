/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from 'react';
import { logout } from '../customs/global/manageLocalStorage';
import { Link, NavLink } from 'react-router-dom';
import { resetCurrentDtr } from '../store/features/dtrSlice';
import { useDispatch } from 'react-redux';
import "./../customs/css/SideNavigation.css";
import { isDepartmentAllowed } from '../customs/global/manageLocalStorage';
import { getLoggedInID } from '../customs/global/manageLocalStorage';
// import { getDepartmentName } from '../customs/global/manageLocalStorage';
// import { getDepartmentLoggedIn } from '../customs/global/manageLocalStorage';

const SideNavigation = ({ isExpanded, showSideNav }) => {
    // const navigate = useNavigate();
    const dispatch = useDispatch();

    const [expandedDropdown, setExpandedDropdown] = useState(null); // State to track expanded dropdown

    const style = { display: !showSideNav && 'flex' }


    const handleLogout = () => {
        dispatch(resetCurrentDtr());
        logout();
    };

    const toggleDropdown = (id) => {
        setExpandedDropdown(expandedDropdown === id ? null : id); // Toggle dropdown state
    };

    // useEffect(() => {
    //     console.log("department id", getDepartmentName(getDepartmentLoggedIn()));
    // }, [])
    

    return (
        <>
            <aside id="sidebar" className={isExpanded ? 'expand' : ''} style={style}>
                <div className="sidebar-brand">
                    <div className="sidebar-logo">
                        <a href="#">ARM Solutions</a>
                    </div>
                </div>
                <ul className="sidebar-nav">
                    {isDepartmentAllowed([1,2]) && (
                        <li className="sidebar-item">
                            <NavLink to='' end className="sidebar-link" aria-label="Analytics">
                                {/* <i className="lni lni-bar-chart"></i> */}
                                <i className="lni lni-stats-up"></i>
                                <span>Analytics</span>
                            </NavLink>
                        </li>
                    )}



                {isDepartmentAllowed() && (

                    <li className="sidebar-item">
                        <a
                            href="#"
                            className={`sidebar-link has-dropdown ${expandedDropdown === 'dtr' ? '' : 'collapsed'}`}
                            data-bs-toggle="collapse"
                            aria-label="DTR"
                            aria-controls="dtr"
                            aria-expanded={expandedDropdown === 'dtr'}
                            onClick={() => toggleDropdown('dtr')}
                        >
                            <i className="lni lni-checkmark"></i>
                            <span>Dtr</span>
                        </a>
                        <ul id="dtr" className={`sidebar-dropdown list-unstyled collapse ${expandedDropdown === 'dtr' ? 'show' : ''}`}>
                        {isDepartmentAllowed() && (
                            
                            <li className="sidebar-item">
                                <NavLink to='general/dtr' className="sidebar-link">My Dtr</NavLink>
                            </li>
                        )}
                        {isDepartmentAllowed([1,2]) && (
                            <li className="sidebar-item">
                                <NavLink to='common/dtr-request' className="sidebar-link">Dtr Requests</NavLink>
                            </li>
                        )}
                        {isDepartmentAllowed([1,2,6]) && (
                            <li className="sidebar-item">
                                <NavLink to='overtime-review' className="sidebar-link">Overtime Requests</NavLink>
                            </li>
                        )}
                        {isDepartmentAllowed([6]) && (
                            <li className="sidebar-item">
                                <NavLink to='dtr-review' className="sidebar-link">Dtr Review</NavLink>
                            </li>
                        )}
                        {isDepartmentAllowed() && (
                            <li className="sidebar-item">
                                <NavLink to='cutoff' className="sidebar-link">Cut off</NavLink>
                            </li>
                        )}
                        </ul>
                    </li>
                )}
                {isDepartmentAllowed([1,8,6,5,7,3,4]) && (
                    <li className="sidebar-item">
                        <NavLink to='common/qoutations' className="sidebar-link" aria-label="Proposal">
                            <i className="lni lni-handshake"></i>
                            <span>Proposal</span>
                        </NavLink>
                    </li>
                )}
                {isDepartmentAllowed() && (
                    <>
                    {/* My Records Dropdown */}
                    <li className="sidebar-item">
                        <a
                            href="#"
                            className={`sidebar-link has-dropdown ${expandedDropdown === 'myrecords' ? '' : 'collapsed'}`}
                            data-bs-toggle="collapse"
                            aria-label="My Records"
                            aria-controls="myrecords"
                            aria-expanded={expandedDropdown === 'myrecords'}
                            onClick={() => toggleDropdown('myrecords')}
                        >
                            <i className="lni lni-protection"></i>
                            <span>My Records</span>
                        </a>
                        <ul id="myrecords" className={`sidebar-dropdown list-unstyled collapse ${expandedDropdown === 'myrecords' ? 'show' : ''}`}>
                            <li className="sidebar-item">
                                <NavLink to='general/my-payslip' className="sidebar-link">Pay Slip</NavLink>
                            </li>
                            <li className="sidebar-item">
                                <NavLink to='general/my-attendance' className="sidebar-link">DTR Logs</NavLink>
                            </li>
                            <li className="sidebar-item">
                                <NavLink to='general/file-overtime' className="sidebar-link">File Over Time</NavLink>
                            </li>
                            <li className="sidebar-item">
                                <NavLink to={`common/overtime-records/${getLoggedInID()}`} className="sidebar-link">Overtime Records</NavLink>
                            </li>
                        </ul>
                    </li>
                    </>
                )}

          
                {isDepartmentAllowed([1,5,7]) && (
                    <>
                    {/* Products */}
                        <li className="sidebar-item">
                            <NavLink to='common/products' className="sidebar-link" aria-label="Products">
                                <i className="lni lni-briefcase"></i>
                                <span>Products</span>
                            </NavLink>
                        </li>	
                    </>
                )}

                {isDepartmentAllowed([1,5,7]) && (
                    <>
                    {/* Products */}
                        <li className="sidebar-item">
                            <NavLink to='common/job-order' className="sidebar-link" aria-label="Job Order">
                               <i className="lni lni-users"></i>
                                <span>Job Order</span>
                            </NavLink>
                        </li>	
                    </>
                )}

                {isDepartmentAllowed([1,8]) && (
                    <>
                      {/* Clients */}
                        <li className="sidebar-item">
                            <NavLink to='common/clients' className="sidebar-link" aria-label="Clients">
                                <i className="lni lni-network"></i>
                                <span>Clients</span>
                            </NavLink>
                        </li>
                    </>
                )}

                {isDepartmentAllowed([1,2]) && (
                    <li className="sidebar-item">
                        <NavLink to='employeeList' className="sidebar-link" aria-label="Employees">
                            <i className="lni lni-list"></i>
                            <span>Employees</span>
                        </NavLink>
                    </li>
                )}
                {isDepartmentAllowed() && (
                    <li className="sidebar-item">
                        <NavLink to={`general/user-profile`} className="sidebar-link" aria-label="Account Setting">
                            <i className="lni lni-cog"></i>
                            <span>Account Setting</span>
                        </NavLink>
                    </li>
                )}


                </ul>
                <div className="sidebar-footer">
                    <Link className="sidebar-link" aria-label="Logout" onClick={handleLogout}>
                        <i className="lni lni-exit"></i>
                        <span>Logout</span>
                    </Link>
                </div>
            </aside>
        </>
    );
}

export default SideNavigation;
