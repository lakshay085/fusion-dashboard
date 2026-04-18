import { useState, useEffect, useCallback, useMemo } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import FileUploader from './components/FileUploader';
import mockData from './data/mockData';
import { fetchOSINT, fetchIMINT } from './utils/api';

function App() {
  const [nodes, setNodes] = useState(mockData);
  const [filters, setFilters] = useState({
    OSINT: true,
    HUMINT: true,
    IMINT: true
  });
  const [uploadLog, setUploadLog] = useState([]);

  // Try fetching from backend on mount
  useEffect(() => {
    async function loadRemoteData() {
      const [osintData, imintData] = await Promise.all([fetchOSINT(), fetchIMINT()]);
      if (osintData.length || imintData.length) {
        setNodes(prev => [...prev, ...osintData, ...imintData]);
      }
    }
    loadRemoteData();
  }, []);

  const handleToggleFilter = useCallback((type) => {
    setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  }, []);

  const handleNodesAdded = useCallback((newNodes, fileName) => {
    setNodes(prev => [...prev, ...newNodes]);
    setUploadLog(prev => [
      { fileName, count: newNodes.length, time: new Date().toISOString(), types: [...new Set(newNodes.map(n => n.type))] },
      ...prev
    ].slice(0, 20));
  }, []);

  const filteredNodes = useMemo(() => {
    return nodes.filter(n => filters[n.type]);
  }, [nodes, filters]);

  const stats = useMemo(() => ({
    total: nodes.length,
    osint: nodes.filter(n => n.type === 'OSINT').length,
    humint: nodes.filter(n => n.type === 'HUMINT').length,
    imint: nodes.filter(n => n.type === 'IMINT').length
  }), [nodes]);

  // Clock
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-layout">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <div className="header-logo">IF</div>
          <div>
            <div className="header-title">Intelligence Fusion Dashboard</div>
            <div className="header-subtitle">Multi-Source Geospatial COP</div>
          </div>
        </div>
        <div className="header-right">
          <div className="header-status">
            <span className="status-dot"></span>
            LIVE — {stats.total} Nodes Active
          </div>
          <div className="header-time">
            {time.toLocaleTimeString('en-US', { hour12: false })} UTC+{-(time.getTimezoneOffset() / 60)}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="app-content">
        <Sidebar
          filters={filters}
          stats={stats}
          onToggleFilter={handleToggleFilter}
          uploadLog={uploadLog}
        >
          <FileUploader onNodesAdded={handleNodesAdded} />
        </Sidebar>

        <MapView nodes={filteredNodes} />
      </div>
    </div>
  );
}

export default App;
