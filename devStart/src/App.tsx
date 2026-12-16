import './App.css'

function App() {
  const desktop = window.desktop

  return (
    <main className="app">
      <div className="welcome-card">
        <div className="logo">D</div>

        <h1>Welcome to DevStart</h1>

        <p className="subtitle">
          Your developer workspace starts here.
        </p>

        <div className="status">
          <span className="status-dot"></span>
          Electron is connected
        </div>

        <div className="system-info">
          <h2>System Information</h2>

          <div className="info-row">
            <span>Platform</span>
            <strong>{desktop.platform}</strong>
          </div>

          <div className="info-row">
            <span>Electron</span>
            <strong>{desktop.versions.electron}</strong>
          </div>

          <div className="info-row">
            <span>Chrome</span>
            <strong>{desktop.versions.chrome}</strong>
          </div>

          <div className="info-row">
            <span>Node.js</span>
            <strong>{desktop.versions.node}</strong>
          </div>
        </div>

        <p className="footer">
          Built with Electron + React + TypeScript
        </p>
      </div>
    </main>
  )
}

export default App
