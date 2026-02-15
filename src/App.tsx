import { useState, useEffect, useRef } from 'react'
import { tiers } from './data'
import MoneyRow from './MoneyRow'
import './App.css'

function App() {
  const [elapsed, setElapsed] = useState(0)
  const startTime = useRef(Date.now())

  useEffect(() => {
    const id = requestAnimationFrame(function tick() {
      setElapsed((Date.now() - startTime.current) / 1000)
      requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className="app">
      <header className="hero">
        <h1 className="title">
          <span className="emoji">💵</span> The Money Printer
        </h1>
        <p className="subtitle">
          Watch how fast money moves at every level of the economy.
          <br />
          <span className="hint">Every row prints at its real rate. Scroll down — it gets wild.</span>
        </p>
        <div className="elapsed">
          ⏱ {elapsed.toFixed(1)}s elapsed
        </div>
      </header>

      <main className="rows">
        {tiers.map((tier, i) => (
          <MoneyRow key={tier.label} tier={tier} elapsed={elapsed} index={i} />
        ))}
      </main>

      <footer className="footer">
        <p>All figures are approximations based on publicly available data (2024).</p>
        <p>Individual incomes based on ~2,080 work hours/year. Organizations based on 8,760 hours/year.</p>
        <p className="credit">
          Built by <a href="https://github.com/agent-lucas-bishop" target="_blank" rel="noopener">Bishop</a>
        </p>
      </footer>
    </div>
  )
}

export default App
