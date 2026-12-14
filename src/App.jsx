import { useEffect, useState } from 'react'
import './App.css'
import Icon from './components/Icon'
import Overview from './pages/Overview'
import TryChanges from './pages/TryChanges'
import Tasks from './pages/Tasks'
import Chat from './pages/Chat'
import Report from './pages/Report'

const pages = [
  { label: 'Overview', icon: 'home', component: Overview },
  { label: 'Try changes', icon: 'tune', component: TryChanges },
  { label: 'Tasks', icon: 'list', component: Tasks },
  { label: 'Chat', icon: 'chat', component: Chat },
  { label: 'Report', icon: 'doc', component: Report },
]

const viewText = {
  'Project manager': 'You are viewing the whole project: schedule, budget and risks.',
  'Team lead': 'Focus on blocked tasks and slow code reviews.',
  Developer: 'Focus on your active tasks and the #api-auth chat.',
  Executive: 'A short view of the deadline and the budget.',
}

function App() {
  const [activePage, setActivePage] = useState(0)
  const [view, setView] = useState('Project manager')
  const [theme, setTheme] = useState(() => localStorage.getItem('sentinel-theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('sentinel-theme', theme)
  }, [theme])

  const ActivePage = pages[activePage].component

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <i><Icon name="pulse" /></i>
          <span>SentinelPulse</span>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          {pages.map((page, index) => (
            <button
              key={page.label}
              type="button"
              className={`nav ${index === activePage ? 'on' : ''}`}
              aria-current={index === activePage ? 'page' : undefined}
              onClick={() => setActivePage(index)}
            >
              <Icon name={page.icon} />
              <span>{page.label}</span>
            </button>
          ))}
        </nav>

        <div className="side-foot">
          <label className="small" htmlFor="view">View as</label>
          <select id="view" value={view} onChange={(event) => setView(event.target.value)}>
            {Object.keys(viewText).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </aside>

      <main>
        <ActivePage key={activePage} view={view} viewText={viewText} />
      </main>
    </div>
  )
}

export default App
