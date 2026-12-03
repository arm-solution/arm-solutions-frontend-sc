import React from 'react'

const MobileFirstNavigation = ({ handleToggle }) => (
    <header className="dashboard-header">
        <button
            className="dashboard-menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-controls="sidebar"
            onClick={handleToggle}
        >
            <span className="dashboard-menu-icon" aria-hidden="true" />
        </button>
        <span className="dashboard-header-title">Dashboard</span>
    </header>
)

export default MobileFirstNavigation
