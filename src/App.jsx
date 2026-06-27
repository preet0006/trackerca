import { useState } from 'react'
import { C } from './lib/theme'
import { useStore } from './hooks/useStore'
import Header    from './components/Header'
import BottomNav from './components/BottomNav'
import Dashboard from './pages/Dashboard'
import Subjects  from './pages/Subjects'
import Tests     from './pages/Tests'
import UPSCPage  from './pages/UPSC'
import Schedule  from './pages/Schedule'

// Only render DBTest in dev mode
const IS_DEV = import.meta.env.DEV
let DBTest = null
if (IS_DEV) {
  // Lazy import only in dev
  import('./components/DBTest').then(m => { DBTest = m.default })
}

const PAGES = [Dashboard, Subjects, Tests, UPSCPage, Schedule]

export default function App() {
  const [activeTab, setActiveTab] = useState(0)
  const store = useStore()

  const PageComponent = PAGES[activeTab]

  return (
    <div style={{ minHeight: '100vh', background: C.ink, color: C.text, fontFamily: "'DM Sans',system-ui,sans-serif", paddingBottom: 80 }}>

      <Header dbStatus={store.dbStatus} />

      <div style={{ padding: '16px 14px' }}>
        {/* DB Test — only in dev */}
        {IS_DEV && DBTest && <DBTest />}

        <PageComponent store={store} />
      </div>

      <BottomNav active={activeTab} onChange={setActiveTab} />

      {/* --- Animated Footer --- */}
      <footer className="dark-footer">
        <style>{`
          .dark-footer {
            text-align: center;
            padding: 24px 20px;
            font-size: 16px;
            border-top: 1px solid rgba(255, 255, 255, 0.05); /* Subtle border for dark mode */
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            box-sizing: border-box;
            margin-top: 20px;
          }
          
          .heart {
            color: #ff4b4b;
            font-size: 20px;
            display: inline-block;
            margin: 0 5px;
            animation: heartbeat 1.2s infinite;
          }
          
          @keyframes heartbeat {
            0%, 100% { transform: scale(1); }
            15% { transform: scale(1.3); }
            30% { transform: scale(1); }
            45% { transform: scale(1.3); }
            60% { transform: scale(1); }
          }
          
          .name {
            font-weight: bold;
            background: linear-gradient(90deg, #ff4b4b, #ff8e53);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-left: 4px;
          }

          @media (max-width: 480px) {
            .dark-footer {
              padding: 16px 15px;
              font-size: 14px;
            }
            .heart {
              font-size: 18px;
            }
          }
        `}</style>

        <p style={{ margin: 0 }}>
          Made with <span className="heart">&hearts;</span> for <span className="name">Rani</span>
        </p>
      </footer>
    </div>
  )
}