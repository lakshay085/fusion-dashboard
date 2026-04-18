function Sidebar({ filters, stats, onToggleFilter, uploadLog, children }) {
    return (
        <aside className="sidebar">
            {/* Stats */}
            <div className="sidebar-section">
                <div className="sidebar-section-title">Intelligence Overview</div>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-value">{stats.total}</div>
                        <div className="stat-label">Total Nodes</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--osint-color)' }}>{stats.osint}</div>
                        <div className="stat-label">OSINT</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--humint-color)' }}>{stats.humint}</div>
                        <div className="stat-label">HUMINT</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value" style={{ color: 'var(--imint-color)' }}>{stats.imint}</div>
                        <div className="stat-label">IMINT</div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="sidebar-section">
                <div className="sidebar-section-title">Layer Filters</div>
                <div className="filter-list">
                    {['OSINT', 'HUMINT', 'IMINT'].map(type => (
                        <div
                            key={type}
                            className={`filter-item ${filters[type] ? 'active' : ''}`}
                            onClick={() => onToggleFilter(type)}
                        >
                            <div className={`filter-dot ${type.toLowerCase()}`}></div>
                            <span className="filter-label">{type}</span>
                            <span className="filter-count">{stats[type.toLowerCase()]}</span>
                            <div className={`filter-toggle ${filters[type] ? 'on' : ''}`}></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* File Upload */}
            {children}

            {/* Activity Feed */}
            <div className="sidebar-section" style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div className="sidebar-section-title">Recent Activity</div>
                <div className="activity-feed" style={{ flex: 1, overflow: 'auto', padding: '0' }}>
                    {uploadLog.length === 0 ? (
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', padding: '16px' }}>
                            Upload files or connect data sources to see activity here
                        </div>
                    ) : (
                        uploadLog.map((log, i) => (
                            <div key={i} className="activity-item">
                                <div>
                                    {log.types.map(t => (
                                        <span key={t} className={`activity-type-badge ${t.toLowerCase()}`} style={{ marginRight: 4 }}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div>
                                    <div className="activity-text">
                                        <strong>{log.fileName}</strong> — {log.count} node{log.count !== 1 ? 's' : ''} added
                                    </div>
                                    <div className="activity-time">
                                        {new Date(log.time).toLocaleTimeString('en-US', { hour12: false })}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
