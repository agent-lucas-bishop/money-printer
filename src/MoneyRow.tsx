import { useRef, useEffect, useState, memo } from 'react'
import { type Tier, getBillType, formatMoney, formatHourly } from './data'
import './MoneyRow.css'

interface Props {
  tier: Tier;
  elapsed: number;
  index: number;
}

const categoryColors: Record<string, string> = {
  income: '#2ecc71',
  corporate: '#3498db',
  government: '#e74c3c',
  absurd: '#f39c12',
}

const categoryLabels: Record<string, string> = {
  income: 'INCOME',
  corporate: 'CORPORATE',
  government: 'GOVERNMENT',
  absurd: '🤯 ABSURD',
}

const MoneyRow = memo(function MoneyRow({ tier, elapsed }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const earned = tier.hourly * (elapsed / 3600)
  const bill = getBillType(tier.hourly)

  // Intersection observer for lazy rendering
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { rootMargin: '200px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Speed: bills per second across the track
  const billsPerSecond = tier.hourly / bill.denomination
  // Duration for one bill to cross the track (in seconds)
  // Faster rate = shorter duration
  const baseDuration = Math.max(0.05, 8 / Math.max(billsPerSecond, 0.5))
  const duration = Math.min(baseDuration, 15) // cap slow ones

  // How many bills visible at once
  const billCount = Math.max(3, Math.min(60, Math.ceil(billsPerSecond * duration * 1.2)))

  const catColor = categoryColors[tier.category]

  return (
    <div
      className={`money-row ${tier.category}`}
      style={{
        '--cat-color': catColor,
        borderLeft: `3px solid ${catColor}`,
      } as React.CSSProperties}
    >
      <div className="row-header">
        <div className="row-label-group">
          <span className="category-badge" style={{ background: catColor }}>
            {categoryLabels[tier.category]}
          </span>
          <h2 className="row-label">{tier.label}</h2>
          <span className="row-rate">{formatHourly(tier.hourly)}</span>
        </div>
        <div className="row-counter">
          <span className="counter-value">{formatMoney(earned)}</span>
          <span className="counter-label">earned since you opened this page</span>
        </div>
      </div>

      <div className="track" ref={trackRef}>
        {visible && (
          <div
            className="bill-strip"
            style={{
              animationDuration: `${duration}s`,
            }}
          >
            {Array.from({ length: billCount }, (_, i) => (
              <div key={i} className={`bill ${bill.visual}`}>
                <div className="bill-inner">
                  {bill.visual === 'pallet' ? (
                    <>
                      <div className="pallet-base" />
                      <div className="pallet-stack" />
                      <div className="pallet-stack s2" />
                      <div className="pallet-stack s3" />
                      <span className="bill-text">{bill.label}</span>
                    </>
                  ) : bill.visual === 'stack' ? (
                    <>
                      <div className="stack-layer l1" />
                      <div className="stack-layer l2" />
                      <div className="stack-layer l3" />
                      <span className="bill-text">{bill.label}</span>
                    </>
                  ) : (
                    <>
                      <span className="bill-dollar">$</span>
                      <span className="bill-denom">{bill.denomination}</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
})

export default MoneyRow
