import { useState, useEffect, useRef } from 'react';

function predictStress({ sleep, study, screen, assignments }) {
  let score = 0;
  if (sleep < 5) score += 35;
  else if (sleep < 7) score += 18;
  else if (sleep >= 9) score += 5;
  if (study > 8) score += 30;
  else if (study > 5) score += 15;
  else if (study > 3) score += 8;
  if (screen > 8) score += 20;
  else if (screen > 5) score += 10;
  else score += 2;
  if (assignments >= 8) score += 25;
  else if (assignments >= 5) score += 12;
  else score += assignments * 1.5;
  const n = Math.min(score, 100);
  if (n < 35) return { level: 'Low', score: n };
  if (n < 65) return { level: 'Medium', score: n };
  return { level: 'High', score: n };
}

function Robot({ mood, speaking, size = 80 }) {
  const c =
    mood === 'Low' ? '#22c55e' : mood === 'Medium' ? '#f59e0b' : '#ef4444';
  const sc = size / 80;
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <svg width={80 * sc} height={90 * sc} viewBox="0 0 80 90" fill="none">
        <line
          x1="40"
          y1="0"
          x2="40"
          y2="12"
          stroke="#2a2a2a"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="40"
          cy="4"
          r="4"
          fill={c}
          style={{ filter: `drop-shadow(0 0 6px ${c})` }}
        >
          {speaking && (
            <animate
              attributeName="r"
              values="4;6;4"
              dur="0.8s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <rect
          x="10"
          y="12"
          width="60"
          height="40"
          rx="10"
          fill="#0f0f0f"
          stroke="#222"
          strokeWidth="1.5"
        />
        <rect
          x="18"
          y="22"
          width="14"
          height="10"
          rx="4"
          fill={c}
          style={{ filter: `drop-shadow(0 0 8px ${c})` }}
        >
          {speaking && (
            <animate
              attributeName="height"
              values="10;2;10"
              dur="0.6s"
              repeatCount="indefinite"
            />
          )}
        </rect>
        <rect
          x="48"
          y="22"
          width="14"
          height="10"
          rx="4"
          fill={c}
          style={{ filter: `drop-shadow(0 0 8px ${c})` }}
        >
          {speaking && (
            <animate
              attributeName="height"
              values="10;2;10"
              dur="0.6s"
              repeatCount="indefinite"
            />
          )}
        </rect>
        {mood === 'High' ? (
          <path
            d="M22 42 Q40 34 58 42"
            stroke="#ef4444"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        ) : mood === 'Medium' ? (
          <line
            x1="22"
            y1="40"
            x2="58"
            y2="40"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M22 38 Q40 48 58 38"
            stroke="#22c55e"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {mood === 'Low' && (
          <>
            <ellipse
              cx="16"
              cy="38"
              rx="5"
              ry="3"
              fill="#ff8fab"
              opacity="0.4"
            />
            <ellipse
              cx="64"
              cy="38"
              rx="5"
              ry="3"
              fill="#ff8fab"
              opacity="0.4"
            />
          </>
        )}
        <rect
          x="14"
          y="56"
          width="52"
          height="30"
          rx="8"
          fill="#0a0a0a"
          stroke="#1a1a1a"
          strokeWidth="1.5"
        />
        <circle cx="40" cy="71" r="7" fill={c} opacity="0.15" />
        <circle
          cx="40"
          cy="71"
          r="3.5"
          fill={c}
          style={{ filter: `drop-shadow(0 0 5px ${c})` }}
        >
          {speaking && (
            <animate
              attributeName="opacity"
              values="1;0.2;1"
              dur="0.5s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <rect
          x="0"
          y="58"
          width="13"
          height="8"
          rx="4"
          fill="#0f0f0f"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <rect
          x="67"
          y="58"
          width="13"
          height="8"
          rx="4"
          fill="#0f0f0f"
          stroke="#1a1a1a"
          strokeWidth="1"
        />
        <rect x="18" y="87" width="14" height="3" rx="1.5" fill="#141414" />
        <rect x="48" y="87" width="14" height="3" rx="1.5" fill="#141414" />
      </svg>
      {speaking && (
        <div
          style={{
            position: 'absolute',
            top: -8,
            right: -12,
            display: 'flex',
            gap: '3px',
            alignItems: 'flex-end',
          }}
        >
          {[1, 2, 3, 2].map((h, i) => (
            <div
              key={i}
              style={{
                width: '3px',
                background: c,
                borderRadius: '2px',
                height: `${h * 5 + 2}px`,
                animation: `soundbar 0.5s ${
                  i * 0.1
                }s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Gauge({ score, level }) {
  const r = 60,
    cx = 100,
    cy = 82,
    circ = Math.PI * r;
  const color =
    level === 'Low' ? '#22c55e' : level === 'Medium' ? '#f59e0b' : '#ef4444';
  return (
    <svg
      viewBox="0 0 200 92"
      style={{
        width: '100%',
        maxWidth: '220px',
        margin: '0 auto',
        display: 'block',
      }}
    >
      <path
        d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke="#141414"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${(score / 100) * circ} ${circ}`}
        style={{
          transition: 'stroke-dasharray 1.4s cubic-bezier(0.34,1.56,0.64,1)',
          filter: `drop-shadow(0 0 8px ${color}80)`,
        }}
      />
      <text
        x={cx}
        y={cx - 8}
        textAnchor="middle"
        fontSize="28"
        fontWeight="800"
        fill={color}
        fontFamily="Sora,sans-serif"
      >
        {score}
      </text>
      <text
        x={cx}
        y={cx + 10}
        textAnchor="middle"
        fontSize="8"
        fill="#333"
        fontFamily="monospace"
        letterSpacing="2"
      >
        STRESS SCORE
      </text>
    </svg>
  );
}

function Donut({ sleep, study, screen, free }) {
  const r = 36,
    cx = 50,
    cy = 50,
    circ = 2 * Math.PI * r;
  const segs = [
    { label: 'Sleep', val: sleep, color: '#818cf8' },
    { label: 'Study', val: study, color: '#38bdf8' },
    { label: 'Screen', val: screen, color: '#fb923c' },
    { label: 'Free', val: Math.max(free, 0), color: '#1c1c1c' },
  ];
  let cum = 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <svg width="96" height="96" viewBox="0 0 100 100">
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#0d0d0d"
            strokeWidth="13"
          />
          {segs.map((s, i) => {
            if (s.val <= 0) return null;
            const portion = (s.val / 24) * circ,
              offset = circ - (cum / 24) * circ;
            cum += s.val;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="13"
                strokeDasharray={`${portion} ${circ}`}
                strokeDashoffset={offset}
                style={{
                  transformOrigin: 'center',
                  transform: 'rotate(-90deg)',
                  transition: 'all 0.4s ease',
                }}
              />
            );
          })}
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: '15px',
              fontWeight: '800',
              color: free < 2 ? '#ef4444' : '#fff',
              fontFamily: 'Sora,sans-serif',
            }}
          >
            {Math.max(free, 0)}h
          </span>
          <span
            style={{
              fontSize: '7px',
              color: '#333',
              letterSpacing: '1.5px',
              fontFamily: 'monospace',
            }}
          >
            FREE
          </span>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        {segs.slice(0, 3).map((s) => (
          <div
            key={s.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              marginBottom: '7px',
            }}
          >
            <div
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '2px',
                background: s.color,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: '10px',
                color: '#3a3a3a',
                fontFamily: 'monospace',
                flex: 1,
                textTransform: 'uppercase',
              }}
            >
              {s.label}
            </span>
            <span
              style={{ fontSize: '11px', fontWeight: '700', color: '#555' }}
            >
              {s.val}h
            </span>
          </div>
        ))}
        <div
          style={{
            borderTop: '1px solid #141414',
            paddingTop: '7px',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <div
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '2px',
              background: free < 0 ? '#ef4444' : '#1a1a1a',
              border: '1px solid #2a2a2a',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: '10px',
              color: free < 0 ? '#ef4444' : '#2a2a2a',
              fontFamily: 'monospace',
              flex: 1,
              textTransform: 'uppercase',
            }}
          >
            Free
          </span>
          <span
            style={{
              fontSize: '11px',
              fontWeight: '700',
              color: free < 0 ? '#ef4444' : '#2a2a2a',
            }}
          >
            {free < 0 ? 'Over!' : free + 'h'}
          </span>
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, unit, onChange, color }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: '20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '9px',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            color: '#3a3a3a',
            letterSpacing: '1.5px',
            fontFamily: 'monospace',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: '11px',
            fontWeight: '700',
            color,
            background: `${color}12`,
            padding: '2px 10px',
            borderRadius: '20px',
            border: `1px solid ${color}22`,
            fontFamily: 'monospace',
          }}
        >
          {value}
          {unit}
        </span>
      </div>
      <div
        style={{
          position: 'relative',
          height: '3px',
          borderRadius: '4px',
          background: '#141414',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '3px',
            borderRadius: '4px',
            width: `${pct}%`,
            background: color,
            transition: 'width 0.1s',
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            opacity: 0,
            cursor: 'pointer',
            height: '3px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            top: '50%',
            transform: 'translateY(-50%) translateX(-50%)',
            left: `${pct}%`,
            background: '#000',
            border: `2px solid ${color}`,
            boxShadow: `0 0 10px ${color}50`,
            transition: 'left 0.1s',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}

function Typed({ text }) {
  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    setShown('');
    setDone(false);
    let i = 0;
    const t = setInterval(() => {
      if (i < text.length) {
        setShown(text.slice(0, ++i));
      } else {
        setDone(true);
        clearInterval(t);
      }
    }, 14);
    return () => clearInterval(t);
  }, [text]);
  return (
    <span>
      {shown}
      {!done && (
        <span style={{ animation: 'blink 1s infinite', opacity: 0.4 }}>|</span>
      )}
    </span>
  );
}

function BreathingExercise() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef(null);
  const phases = [
    {
      name: 'inhale',
      label: 'Breathe IN',
      duration: 4,
      color: '#818cf8',
      scale: 1.45,
    },
    {
      name: 'hold',
      label: 'Hold...',
      duration: 4,
      color: '#f59e0b',
      scale: 1.45,
    },
    {
      name: 'exhale',
      label: 'Breathe OUT',
      duration: 6,
      color: '#22c55e',
      scale: 1.0,
    },
  ];
  function start() {
    setActive(true);
    setPhaseIdx(0);
    setCount(4);
    setCycles(0);
  }
  function stop() {
    clearInterval(intervalRef.current);
    setActive(false);
    setCount(0);
  }
  useEffect(() => {
    if (!active) return;
    clearInterval(intervalRef.current);
    let c = phases[phaseIdx].duration;
    setCount(c);
    intervalRef.current = setInterval(() => {
      c--;
      if (c <= 0) {
        clearInterval(intervalRef.current);
        const next = (phaseIdx + 1) % 3;
        if (phaseIdx === 2) setCycles((p) => p + 1);
        setPhaseIdx(next);
      } else setCount(c);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [phaseIdx, active]);
  const cur = phases[phaseIdx];
  const prog = active
    ? ((phases[phaseIdx].duration - count) / phases[phaseIdx].duration) * 376
    : 0;
  return (
    <div style={{ textAlign: 'center', padding: '16px 0' }}>
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '18px',
        }}
      >
        <svg width="156" height="156" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#141414"
            strokeWidth="6"
          />
          {active && (
            <circle
              cx="80"
              cy="80"
              r="60"
              fill="none"
              stroke={cur.color}
              strokeWidth="6"
              strokeDasharray={`${prog} 376`}
              strokeLinecap="round"
              style={{
                transformOrigin: 'center',
                transform: 'rotate(-90deg)',
                transition: 'stroke-dasharray 1s linear',
                filter: `drop-shadow(0 0 8px ${cur.color}60)`,
              }}
            />
          )}
        </svg>
        <div style={{ position: 'absolute' }}>
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: active ? `${cur.color}18` : '#141414',
              border: `2px solid ${active ? cur.color : '#1e1e1e'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.8s ease',
              transform: active ? `scale(${cur.scale})` : 'scale(1)',
              boxShadow: active ? `0 0 24px ${cur.color}30` : 'none',
            }}
          >
            <span
              style={{
                fontSize: '24px',
                fontWeight: '800',
                color: active ? cur.color : '#333',
                fontFamily: 'Sora,sans-serif',
              }}
            >
              {active ? count : 'GO'}
            </span>
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: '14px',
          fontWeight: '600',
          color: active ? cur.color : '#333',
          marginBottom: '8px',
          fontFamily: 'Sora,sans-serif',
          transition: 'color 0.5s',
        }}
      >
        {active ? cur.label : '4-4-6 Box Breathing'}
      </div>
      {cycles > 0 && (
        <div
          style={{
            fontSize: '11px',
            color: '#22c55e',
            fontFamily: 'monospace',
            marginBottom: '10px',
          }}
        >
          Cycles: {cycles} done!
        </div>
      )}
      <button
        onClick={active ? stop : start}
        style={{
          padding: '10px 28px',
          background: active ? '#141414' : '#fff',
          color: active ? '#555' : '#000',
          border: active ? '1px solid #1e1e1e' : 'none',
          borderRadius: '8px',
          fontSize: '13px',
          fontWeight: '700',
          cursor: 'pointer',
          fontFamily: 'Sora,sans-serif',
        }}
      >
        {active ? 'Stop' : 'Start Breathing'}
      </button>
    </div>
  );
}

function MemoryGame() {
  const emojis = [
    '\uD83C\uDF38',
    '\u26A1',
    '\uD83C\uDFAF',
    '\uD83C\uDF19',
    '\uD83D\uDD25',
    '\uD83D\uDC8E',
    '\uD83C\uDFB5',
    '\uD83C\uDF0A',
  ];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  function init() {
    const deck = [...emojis, ...emojis]
      .map((e, i) => ({ id: i, emoji: e, k: Math.random() }))
      .sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
  }
  useEffect(() => {
    init();
  }, []);
  function flip(idx) {
    if (
      flipped.length === 2 ||
      flipped.includes(idx) ||
      matched.includes(cards[idx].emoji)
    )
      return;
    const nf = [...flipped, idx];
    setFlipped(nf);
    if (nf.length === 2) {
      setMoves((m) => m + 1);
      if (cards[nf[0]].emoji === cards[nf[1]].emoji) {
        const nm = [...matched, cards[nf[0]].emoji];
        setMatched(nm);
        setFlipped([]);
        if (nm.length === emojis.length) setWon(true);
      } else setTimeout(() => setFlipped([]), 900);
    }
  }
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px',
        }}
      >
        <span
          style={{ fontSize: '11px', color: '#333', fontFamily: 'monospace' }}
        >
          MOVES: {moves}
        </span>
        <button
          onClick={init}
          style={{
            padding: '5px 14px',
            background: '#141414',
            color: '#555',
            border: '1px solid #1e1e1e',
            borderRadius: '6px',
            fontSize: '10px',
            cursor: 'pointer',
            fontFamily: 'monospace',
          }}
        >
          RESET
        </button>
        <span
          style={{ fontSize: '11px', color: '#333', fontFamily: 'monospace' }}
        >
          FOUND: {matched.length}/{emojis.length}
        </span>
      </div>
      {won && (
        <div
          style={{
            textAlign: 'center',
            padding: '10px',
            marginBottom: '12px',
            background: '#22c55e10',
            border: '1px solid #22c55e30',
            borderRadius: '10px',
          }}
        >
          <span
            style={{ fontSize: '13px', color: '#22c55e', fontWeight: '700' }}
          >
            NICE YAAR! Won in {moves} moves!
          </span>
        </div>
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: '7px',
        }}
      >
        {cards.map((card, idx) => {
          const isF = flipped.includes(idx) || matched.includes(card.emoji);
          return (
            <button
              key={card.k}
              onClick={() => flip(idx)}
              style={{
                aspectRatio: '1',
                borderRadius: '10px',
                border: '1px solid #1a1a1a',
                background: isF ? '#1a1a1a' : '#0d0d0d',
                fontSize: '20px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                transform: isF ? 'scale(1.05)' : 'scale(1)',
                boxShadow: matched.includes(card.emoji)
                  ? '0 0 12px #22c55e30'
                  : 'none',
              }}
            >
              {isF ? card.emoji : ''}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StressClicker() {
  const [count, setCount] = useState(0);
  const [particles, setParticles] = useState([]);
  const [combo, setCombo] = useState(0);
  const [lastClick, setLastClick] = useState(0);
  const timerRef = useRef(null);
  function smash(e) {
    const now = Date.now(),
      nc = now - lastClick < 500 ? combo + 1 : 1;
    setCombo(nc);
    setLastClick(now);
    setCount((c) => c + 1);
    const id = now + Math.random(),
      rect = e.currentTarget.getBoundingClientRect();
    setParticles((prev) => [
      ...prev,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top, combo: nc },
    ]);
    setTimeout(
      () => setParticles((prev) => prev.filter((p) => p.id !== id)),
      700
    );
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCombo(0), 600);
  }
  const msg =
    combo >= 5
      ? `OH WOW YAAR!! ${combo}x COMBO!`
      : combo >= 3
      ? `NICE! ${combo}x combo!`
      : count === 0
      ? 'Tap to smash stress!'
      : count < 10
      ? 'Let it out yaar!'
      : count < 30
      ? 'AREE AREE AREE!'
      : 'STRESS = GONE bhai!';
  return (
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          fontSize: '12px',
          color: '#555',
          fontFamily: 'monospace',
          marginBottom: '16px',
          minHeight: '18px',
          letterSpacing: '1px',
        }}
      >
        {msg}
      </div>
      <div
        style={{ position: 'relative', display: 'inline-block' }}
        onClick={smash}
      >
        <div
          style={{
            width: '130px',
            height: '130px',
            borderRadius: '50%',
            margin: '0 auto',
            background: 'radial-gradient(circle, #1e1e1e, #0d0d0d)',
            border: combo >= 3 ? '2px solid #f59e0b' : '1px solid #1e1e1e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            userSelect: 'none',
            transition: 'all 0.1s',
            boxShadow:
              combo >= 5
                ? '0 0 40px #f59e0b40'
                : combo >= 3
                ? '0 0 20px #f59e0b20'
                : 'none',
            fontSize: '48px',
          }}
        >
          {combo >= 5 ? '\uD83D\uDCA5' : combo >= 3 ? '\u26A1' : '\uD83E\uDDE0'}
        </div>
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x,
              top: p.y,
              pointerEvents: 'none',
              fontSize: p.combo >= 3 ? '17px' : '13px',
              fontWeight: '700',
              color:
                p.combo >= 5 ? '#f59e0b' : p.combo >= 3 ? '#fb923c' : '#22c55e',
              animation: 'floatUp 0.7s ease forwards',
              fontFamily: 'Sora,sans-serif',
              whiteSpace: 'nowrap',
            }}
          >
            {p.combo >= 5
              ? `${p.combo}x COMBO!`
              : p.combo >= 3
              ? `${p.combo}x`
              : '+1'}
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: '14px',
          fontSize: '26px',
          fontWeight: '800',
          color: '#fff',
          fontFamily: 'Sora,sans-serif',
        }}
      >
        {count}
      </div>
      <div
        style={{
          fontSize: '9px',
          color: '#2a2a2a',
          fontFamily: 'monospace',
          letterSpacing: '2px',
          marginBottom: '12px',
        }}
      >
        STRESS SMASHED
      </div>
      {count > 0 && (
        <button
          onClick={() => {
            setCount(0);
            setCombo(0);
          }}
          style={{
            padding: '6px 16px',
            background: '#141414',
            color: '#333',
            border: '1px solid #1e1e1e',
            borderRadius: '6px',
            fontSize: '10px',
            cursor: 'pointer',
          }}
        >
          RESET
        </button>
      )}
    </div>
  );
}

function MusicPlayer() {
  const [playing, setPlaying] = useState(null);
  const [vol, setVol] = useState(55);
  const [bars, setBars] = useState(Array(18).fill(2));
  const audioCtxRef = useRef(null);
  const nodesRef = useRef({});
  const tracks = [
    {
      id: 'rain',
      label: 'Rain Sounds',
      emoji: '\uD83C\uDF27\uFE0F',
      desc: 'Focus and calm',
    },
    {
      id: 'ocean',
      label: 'Ocean Waves',
      emoji: '\uD83C\uDF0A',
      desc: 'Deep relaxation',
    },
    {
      id: 'lofi',
      label: 'Lo-Fi Beats',
      emoji: '\uD83C\uDFB5',
      desc: 'Study mode',
    },
    {
      id: 'forest',
      label: 'Forest Birds',
      emoji: '\uD83C\uDF3F',
      desc: 'Nature calm',
    },
    {
      id: 'white',
      label: 'White Noise',
      emoji: '\uD83E\uDD0D',
      desc: 'Block distractions',
    },
  ];
  function stopAll() {
    Object.values(nodesRef.current).forEach((n) => {
      try {
        n.stop && n.stop();
        n.disconnect && n.disconnect();
      } catch {}
    });
    nodesRef.current = {};
  }
  function playTrack(id) {
    if (playing === id) {
      stopAll();
      setPlaying(null);
      return;
    }
    stopAll();
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed')
        audioCtxRef.current = new (window.AudioContext ||
          window.webkitAudioContext)();
      const ctx = audioCtxRef.current,
        gain = ctx.createGain();
      gain.gain.value = vol / 100;
      gain.connect(ctx.destination);
      if (id === 'lofi') {
        const notes = [220, 247, 277, 330, 370, 440, 494, 523];
        let t = ctx.currentTime;
        for (let i = 0; i < 48; i++) {
          const osc = ctx.createOscillator(),
            g = ctx.createGain();
          osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
          osc.type = 'triangle';
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.1, t + 0.04);
          g.gain.linearRampToValueAtTime(0, t + 0.28);
          osc.connect(g);
          g.connect(gain);
          osc.start(t);
          osc.stop(t + 0.3);
          t += 0.22 + Math.random() * 0.3;
        }
        nodesRef.current = { gain };
      } else {
        const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
          d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const f = ctx.createBiquadFilter();
        if (id === 'rain') {
          f.type = 'lowpass';
          f.frequency.value = 450;
        } else if (id === 'ocean') {
          f.type = 'lowpass';
          f.frequency.value = 150;
        } else if (id === 'forest') {
          f.type = 'bandpass';
          f.frequency.value = 1400;
          f.Q.value = 0.4;
        } else {
          f.type = 'allpass';
        }
        src.connect(f);
        f.connect(gain);
        src.start();
        nodesRef.current = { src, f, gain };
      }
      setPlaying(id);
    } catch (e) {
      console.log(e);
    }
  }
  useEffect(() => {
    if (!playing) return;
    const iv = setInterval(
      () =>
        setBars(
          Array(18)
            .fill(0)
            .map(() => Math.random() * 26 + 3)
        ),
      110
    );
    return () => clearInterval(iv);
  }, [playing]);
  useEffect(() => {
    if (nodesRef.current.gain) nodesRef.current.gain.gain.value = vol / 100;
  }, [vol]);
  return (
    <div>
      {playing && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '3px',
            height: '34px',
            marginBottom: '14px',
            justifyContent: 'center',
          }}
        >
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: '5px',
                height: `${h}px`,
                borderRadius: '3px',
                background: `hsl(${240 + i * 7},65%,60%)`,
                transition: 'height 0.11s ease',
              }}
            />
          ))}
        </div>
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
          marginBottom: '14px',
        }}
      >
        {tracks.map((t) => {
          const on = playing === t.id;
          return (
            <button
              key={t.id}
              onClick={() => playTrack(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '11px 15px',
                background: on ? '#1a1a1a' : '#0d0d0d',
                border: `1px solid ${on ? '#818cf8' : '#141414'}`,
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: '18px' }}>{t.emoji}</span>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: on ? '#fff' : '#444',
                    fontFamily: 'Sora,sans-serif',
                  }}
                >
                  {t.label}
                </div>
                <div
                  style={{
                    fontSize: '9px',
                    color: '#2a2a2a',
                    fontFamily: 'monospace',
                  }}
                >
                  {t.desc}
                </div>
              </div>
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: on ? '#818cf8' : '#141414',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {on ? (
                  <div
                    style={{
                      display: 'flex',
                      gap: '2px',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '3px',
                        height: '9px',
                        background: '#000',
                        borderRadius: '1px',
                      }}
                    />
                    <div
                      style={{
                        width: '3px',
                        height: '9px',
                        background: '#000',
                        borderRadius: '1px',
                      }}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent',
                      borderLeft: '7px solid #444',
                      marginLeft: '2px',
                    }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span
          style={{ fontSize: '9px', color: '#2a2a2a', fontFamily: 'monospace' }}
        >
          VOL
        </span>
        <div
          style={{
            flex: 1,
            position: 'relative',
            height: '3px',
            background: '#141414',
            borderRadius: '4px',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '3px',
              borderRadius: '4px',
              width: `${vol}%`,
              background: '#818cf8',
            }}
          />
          <input
            type="range"
            min={0}
            max={100}
            value={vol}
            onChange={(e) => setVol(Number(e.target.value))}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              opacity: 0,
              cursor: 'pointer',
              height: '3px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              top: '50%',
              transform: 'translateY(-50%) translateX(-50%)',
              left: `${vol}%`,
              background: '#000',
              border: '2px solid #818cf8',
              pointerEvents: 'none',
            }}
          />
        </div>
        <span
          style={{
            fontSize: '10px',
            color: '#444',
            fontFamily: 'monospace',
            minWidth: '26px',
          }}
        >
          {vol}%
        </span>
      </div>
    </div>
  );
}

function Card({ title, badge, accent = '#818cf8', children }) {
  return (
    <div
      style={{
        background: '#080808',
        border: '1px solid #141414',
        borderRadius: '16px',
        padding: '22px',
        marginBottom: '10px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '18px',
        }}
      >
        <span
          style={{
            fontSize: '9px',
            color: '#2a2a2a',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}
        >
          {title}
        </span>
        {badge && (
          <span
            style={{
              fontSize: '9px',
              color: accent,
              background: `${accent}10`,
              padding: '2px 10px',
              borderRadius: '20px',
              border: `1px solid ${accent}20`,
              fontFamily: 'monospace',
              letterSpacing: '1px',
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

export default function App() {
  const [sleep, setSleep] = useState(7);
  const [study, setStudy] = useState(4);
  const [screen, setScreen] = useState(3);
  const [assignments, setAssignments] = useState(4);
  const [result, setResult] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [activeTab, setActiveTab] = useState('advice');
  const [section, setSection] = useState('predict');
  const used = sleep + study + screen,
    free = 24 - used;
  const handleSleep = (v) => setSleep(Math.min(v, 24 - study - screen));
  const handleStudy = (v) => setStudy(Math.min(v, 24 - sleep - screen));
  const handleScreen = (v) => setScreen(Math.min(v, 24 - sleep - study));
  const lc = result
    ? result.level === 'Low'
      ? '#22c55e'
      : result.level === 'Medium'
      ? '#f59e0b'
      : '#ef4444'
    : '#333';

  async function analyze() {
    setLoading(true);
    setResult(null);
    setAiData(null);
    setSpeaking(false);
    const pred = predictStress({ sleep, study, screen, assignments });
    await new Promise((r) => setTimeout(r, 600));
    setResult(pred);
    setSpeaking(true);
    const slang =
      pred.level === 'High'
        ? 'OH NO YAAR! This is really not good!'
        : pred.level === 'Medium'
        ? 'Aree yaar, kuch toh kar ab!'
        : 'NICE! You are actually killing it!';
    try {
      const prompt = `You are Byte, a cool desi robot friend giving stress advice with slangs like yaar bhai aree nice oh no. Student: Sleep ${sleep}h Study ${study}h Screen ${screen}h Free ${free}h Tasks ${assignments}/10 Stress ${pred.level} score ${pred.score}. Reply ONLY valid JSON: {"friendAdvice":"2-3 sentences desi bestie style with 1-2 slangs and one tip for today","forecast":"2 sentences what happens if pattern continues weeks from now specific to numbers","medicalTips":["tip1","tip2","tip3"],"quickWins":["10 min action","tonight action","this week action"]}`;
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const data = await res.json();
      const raw = data.content?.map((b) => b.text || '').join('') || '{}';
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setAiData({ slang, ...parsed });
    } catch {
      setAiData({
        slang,
        friendAdvice:
          pred.level === 'High'
            ? `Aree yaar ${sleep}h sleep with ${study}h study is way too much your brain needs rest bhai! Try 25-min focused study blocks with 5-min breaks today. You got this yaar!`
            : `Nice going bhai sleep looks okay. Just cut that ${screen}h screen time a little your eyes and brain will thank you!`,
        forecast:
          pred.level === 'High'
            ? 'If this keeps up burnout is real within 2-3 weeks yaar. Memory and focus will take a serious hit from this recovery deficit.'
            : 'Sustainable short-term! Just protect your free time and keep sleep above 7h consistently.',
        medicalTips: [
          sleep < 7
            ? 'Increase sleep to 7h plus critical for memory and immune function'
            : 'Great sleep keep consistent sleep wake times even on weekends',
          screen > 6
            ? 'Eye strain risk use 20-20-20 rule every 20min look 20ft away for 20 seconds'
            : 'Good screen balance keep blue light glasses handy for evening sessions',
          study > 6
            ? 'High cortisol from long study sessions a 5-min walk every hour reduces stress hormones significantly'
            : 'Add light physical activity to boost BDNF the brains learning chemical',
        ],
        quickWins: [
          'Drink a full glass of water right now',
          sleep < 7
            ? 'Sleep 20 minutes earlier tonight'
            : 'Do a 10-minute evening walk without your phone',
          assignments > 7
            ? 'Break your biggest task into 3 smaller subtasks right now'
            : 'Review your week and celebrate one thing you did well',
        ],
      });
    }
    setSpeaking(false);
    setLoading(false);
  }

  const navItems = [
    { id: 'predict', label: 'Predictor', emoji: '\uD83E\uDDE0' },
    { id: 'relief', label: 'Relief', emoji: '\uD83C\uDF2C\uFE0F' },
    { id: 'games', label: 'Games', emoji: '\uD83C\uDFAE' },
    { id: 'music', label: 'Music', emoji: '\uD83C\uDFB5' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html,body{background:#000;font-family:Sora,sans-serif;color:#fff;min-height:100vh;}
        input[type=range]{-webkit-appearance:none;appearance:none;background:transparent;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes soundbar{from{transform:scaleY(0.3)}to{transform:scaleY(1)}}
        @keyframes pulse{0%,100%{opacity:0.4}50%{opacity:1}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes floatUp{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-40px)}}
        @keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
        @keyframes popIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
        .fu{animation:fadeUp 0.5s ease forwards;}
        .fu2{animation:fadeUp 0.5s 0.08s ease forwards;opacity:0;}
        .rfloat{animation:float 3.5s ease-in-out infinite;display:inline-block;}
        .sec{animation:slideIn 0.3s ease forwards;}
        .pop{animation:popIn 0.35s ease forwards;}
        ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:#000;}::-webkit-scrollbar-thumb{background:#1a1a1a;border-radius:4px;}
        button:focus{outline:none;}
      `}</style>
      <div
        style={{
          minHeight: '100vh',
          background: '#000',
          paddingBottom: '100px',
        }}
      >
        <div
          style={{ textAlign: 'center', padding: '52px 16px 34px' }}
          className="fu"
        >
          <div
            style={{
              fontSize: '9px',
              color: '#1e1e1e',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              fontFamily: 'monospace',
              marginBottom: '16px',
            }}
          >
            MindEase - Your AI Stress Buddy
          </div>
          <h1
            style={{
              fontSize: 'clamp(30px,6vw,50px)',
              fontWeight: '800',
              lineHeight: 1.08,
              letterSpacing: '-1.5px',
              marginBottom: '12px',
            }}
          >
            Hey yaar, how
            <br />
            <span style={{ color: '#252525' }}>stressed are you?</span>
          </h1>
          <p
            style={{
              color: '#2a2a2a',
              fontSize: '13px',
              maxWidth: '270px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Byte is your AI dost - stress checker, doctor, DJ and gamer all in
            one.
          </p>
        </div>
        <div
          className="fu2"
          style={{
            maxWidth: '490px',
            margin: '0 auto 14px',
            padding: '0 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '5px',
              background: '#080808',
              padding: '5px',
              borderRadius: '14px',
              border: '1px solid #141414',
            }}
          >
            {navItems.map((n) => {
              const on = section === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setSection(n.id)}
                  style={{
                    flex: 1,
                    padding: '10px 4px',
                    borderRadius: '9px',
                    border: 'none',
                    cursor: 'pointer',
                    background: on ? '#141414' : 'transparent',
                    transition: 'all 0.2s',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '3px',
                  }}
                >
                  <span style={{ fontSize: '17px' }}>{n.emoji}</span>
                  <span
                    style={{
                      fontSize: '8px',
                      fontFamily: 'monospace',
                      color: on ? '#fff' : '#2a2a2a',
                      transition: 'color 0.2s',
                    }}
                  >
                    {n.label.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ maxWidth: '490px', margin: '0 auto', padding: '0 16px' }}>
          {section === 'predict' && (
            <div className="sec">
              <Card
                title="24-Hour Budget"
                badge={`${used}h used - ${Math.max(free, 0)}h free`}
              >
                <Donut
                  sleep={sleep}
                  study={study}
                  screen={screen}
                  free={free}
                />
              </Card>
              <Card title="Adjust Your Day">
                <Slider
                  label="Sleep"
                  value={sleep}
                  min={2}
                  max={12}
                  unit="h"
                  onChange={handleSleep}
                  color="#818cf8"
                />
                <Slider
                  label="Study"
                  value={study}
                  min={0}
                  max={14}
                  unit="h"
                  onChange={handleStudy}
                  color="#38bdf8"
                />
                <Slider
                  label="Screen Time"
                  value={screen}
                  min={0}
                  max={14}
                  unit="h"
                  onChange={handleScreen}
                  color="#fb923c"
                />
                <div
                  style={{
                    height: '1px',
                    background: '#0f0f0f',
                    margin: '4px 0 18px',
                  }}
                />
                <div style={{ marginBottom: '22px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#3a3a3a',
                        letterSpacing: '1.5px',
                        fontFamily: 'monospace',
                        textTransform: 'uppercase',
                      }}
                    >
                      Assignment Load
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        color: '#c084fc',
                        background: '#c084fc12',
                        padding: '2px 10px',
                        borderRadius: '20px',
                        border: '1px solid #c084fc22',
                        fontFamily: 'monospace',
                      }}
                    >
                      {assignments}/10
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <button
                        key={n}
                        onClick={() => setAssignments(n)}
                        style={{
                          flex: 1,
                          height: '22px',
                          borderRadius: '4px',
                          border: 'none',
                          cursor: 'pointer',
                          background: n <= assignments ? '#c084fc' : '#111',
                          boxShadow:
                            n <= assignments ? '0 0 6px #c084fc25' : 'none',
                          transition: 'all 0.15s',
                        }}
                      />
                    ))}
                  </div>
                </div>
                <button
                  onClick={analyze}
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '15px',
                    background: loading ? '#0d0d0d' : '#fff',
                    color: loading ? '#333' : '#000',
                    border: loading ? '1px solid #1a1a1a' : 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '700',
                    fontFamily: 'Sora,sans-serif',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {loading ? (
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                      }}
                    >
                      <svg
                        style={{
                          animation: 'spin 1s linear infinite',
                          width: '15px',
                          height: '15px',
                        }}
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="#2a2a2a"
                          strokeWidth="3"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="#666"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Byte is thinking yaar...
                    </span>
                  ) : (
                    'Analyze My Stress'
                  )}
                </button>
              </Card>
              {result && aiData && (
                <div
                  className="pop"
                  style={{
                    background: '#080808',
                    border: `1px solid ${lc}18`,
                    borderRadius: '16px',
                    padding: '22px',
                    boxShadow: `0 0 60px ${lc}04`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '12px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '9px',
                        color: '#2a2a2a',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        fontFamily: 'monospace',
                      }}
                    >
                      Result
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        color: lc,
                        background: `${lc}10`,
                        padding: '3px 12px',
                        borderRadius: '20px',
                        border: `1px solid ${lc}22`,
                        fontFamily: 'monospace',
                      }}
                    >
                      {result.level.toUpperCase()} STRESS
                    </span>
                  </div>
                  <div style={{ textAlign: 'center', marginBottom: '6px' }}>
                    <span
                      style={{
                        fontSize: '15px',
                        fontWeight: '700',
                        color: lc,
                        fontFamily: 'Sora,sans-serif',
                      }}
                    >
                      {aiData.slang}
                    </span>
                  </div>
                  <Gauge score={result.score} level={result.level} />
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4,1fr)',
                      gap: '6px',
                      margin: '14px 0 18px',
                    }}
                  >
                    {[
                      { l: 'Sleep', v: `${sleep}h`, c: '#818cf8' },
                      { l: 'Study', v: `${study}h`, c: '#38bdf8' },
                      { l: 'Screen', v: `${screen}h`, c: '#fb923c' },
                      {
                        l: 'Free',
                        v: `${Math.max(free, 0)}h`,
                        c: free < 2 ? '#ef4444' : '#222',
                      },
                    ].map((s) => (
                      <div
                        key={s.l}
                        style={{
                          background: '#0d0d0d',
                          border: '1px solid #141414',
                          borderRadius: '9px',
                          padding: '10px 5px',
                          textAlign: 'center',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '13px',
                            fontWeight: '700',
                            color: s.c,
                            marginBottom: '2px',
                          }}
                        >
                          {s.v}
                        </div>
                        <div
                          style={{
                            fontSize: '8px',
                            color: '#222',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            fontFamily: 'monospace',
                          }}
                        >
                          {s.l}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '4px',
                      background: '#0d0d0d',
                      padding: '4px',
                      borderRadius: '10px',
                      marginBottom: '12px',
                      border: '1px solid #141414',
                    }}
                  >
                    {[
                      ['advice', 'Friend'],
                      ['forecast', 'Future'],
                      ['medical', 'Medical'],
                      ['wins', 'Quick Wins'],
                    ].map(([tab, label]) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                          flex: 1,
                          padding: '8px 3px',
                          borderRadius: '7px',
                          border:
                            activeTab === tab
                              ? '1px solid #1e1e1e'
                              : '1px solid transparent',
                          background:
                            activeTab === tab ? '#1a1a1a' : 'transparent',
                          cursor: 'pointer',
                          fontSize: '8px',
                          fontWeight: '600',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase',
                          fontFamily: 'monospace',
                          color: activeTab === tab ? '#fff' : '#2a2a2a',
                          transition: 'all 0.2s',
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      background: '#0d0d0d',
                      border: '1px solid #141414',
                      borderRadius: '12px',
                      padding: '16px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                      }}
                    >
                      <div style={{ flexShrink: 0, textAlign: 'center' }}>
                        <div className="rfloat">
                          <Robot
                            mood={result.level}
                            speaking={speaking}
                            size={68}
                          />
                        </div>
                        <div
                          style={{
                            fontSize: '7px',
                            color: '#1a1a1a',
                            fontFamily: 'monospace',
                            letterSpacing: '1.5px',
                            marginTop: '4px',
                          }}
                        >
                          BYTE
                        </div>
                      </div>
                      <div style={{ flex: 1, paddingTop: '2px' }}>
                        {activeTab === 'advice' && (
                          <>
                            <div
                              style={{
                                fontSize: '8px',
                                color: '#1e1e1e',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                fontFamily: 'monospace',
                                marginBottom: '8px',
                              }}
                            >
                              Your buddy Byte says
                            </div>
                            <p
                              style={{
                                fontSize: '13px',
                                color: '#555',
                                lineHeight: '1.85',
                              }}
                            >
                              <Typed text={aiData.friendAdvice} />
                            </p>
                          </>
                        )}
                        {activeTab === 'forecast' && (
                          <>
                            <div
                              style={{
                                fontSize: '8px',
                                color: '#1e1e1e',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                fontFamily: 'monospace',
                                marginBottom: '8px',
                              }}
                            >
                              If this continues
                            </div>
                            <p
                              style={{
                                fontSize: '13px',
                                color: '#555',
                                lineHeight: '1.85',
                              }}
                            >
                              <Typed text={aiData.forecast} />
                            </p>
                            <div
                              style={{
                                marginTop: '12px',
                                padding: '8px 12px',
                                background: `${lc}07`,
                                border: `1px solid ${lc}18`,
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '7px',
                              }}
                            >
                              <div
                                style={{
                                  width: '5px',
                                  height: '5px',
                                  borderRadius: '50%',
                                  background: lc,
                                  animation: 'pulse 1.8s ease-in-out infinite',
                                  flexShrink: 0,
                                }}
                              />
                              <span
                                style={{
                                  fontSize: '9px',
                                  color: lc,
                                  fontFamily: 'monospace',
                                }}
                              >
                                {result.level === 'High'
                                  ? 'High risk act now yaar'
                                  : result.level === 'Medium'
                                  ? 'Moderate risk watch it bhai'
                                  : 'You are doing nice keep it up'}
                              </span>
                            </div>
                          </>
                        )}
                        {activeTab === 'medical' && (
                          <div>
                            <div
                              style={{
                                fontSize: '8px',
                                color: '#1e1e1e',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                fontFamily: 'monospace',
                                marginBottom: '10px',
                              }}
                            >
                              Medical Advice
                            </div>
                            {aiData.medicalTips.map((tip, i) => (
                              <div
                                key={i}
                                style={{
                                  display: 'flex',
                                  gap: '9px',
                                  marginBottom: '10px',
                                  alignItems: 'flex-start',
                                }}
                              >
                                <div
                                  style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    background: '#141414',
                                    border: '1px solid #1e1e1e',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    marginTop: '1px',
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: '8px',
                                      color: '#444',
                                      fontFamily: 'monospace',
                                    }}
                                  >
                                    {i + 1}
                                  </span>
                                </div>
                                <p
                                  style={{
                                    fontSize: '12px',
                                    color: '#444',
                                    lineHeight: '1.7',
                                  }}
                                >
                                  {tip}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                        {activeTab === 'wins' && (
                          <div>
                            <div
                              style={{
                                fontSize: '8px',
                                color: '#1e1e1e',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                fontFamily: 'monospace',
                                marginBottom: '10px',
                              }}
                            >
                              Quick Wins
                            </div>
                            {[
                              ['10 min', '#22c55e'],
                              ['Tonight', '#f59e0b'],
                              ['This week', '#818cf8'],
                            ].map(([label, color], i) => (
                              <div
                                key={i}
                                style={{
                                  display: 'flex',
                                  gap: '9px',
                                  marginBottom: '10px',
                                  alignItems: 'flex-start',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: '9px',
                                    color,
                                    background: `${color}12`,
                                    padding: '2px 8px',
                                    borderRadius: '20px',
                                    border: `1px solid ${color}22`,
                                    fontFamily: 'monospace',
                                    flexShrink: 0,
                                    whiteSpace: 'nowrap',
                                    marginTop: '2px',
                                  }}
                                >
                                  {label}
                                </span>
                                <p
                                  style={{
                                    fontSize: '12px',
                                    color: '#444',
                                    lineHeight: '1.7',
                                  }}
                                >
                                  {aiData.quickWins[i]}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {section === 'relief' && (
            <div className="sec">
              <Card
                title="Byte Advice Corner"
                badge="Desi wisdom"
                accent="#f59e0b"
              >
                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div className="rfloat" style={{ flexShrink: 0 }}>
                    <Robot mood="Low" speaking={false} size={58} />
                  </div>
                  <div style={{ flex: 1 }}>
                    {[
                      'Aree yaar close that 47th browser tab. One task at a time bhai.',
                      'NICE reminder: You have survived 100% of your worst days so far!',
                      'OH NO you forgot to drink water right? Go right now. I will wait.',
                      'Yaar a 10-min walk beats doom scrolling every single time. Trust.',
                      'Your brain is not a machine. Even computers need to restart!',
                      'OH NO YAAR 2am study sessions are not the flex you think they are.',
                    ].map((q, i) => (
                      <div
                        key={i}
                        style={{
                          padding: '9px 13px',
                          background: '#0d0d0d',
                          border: '1px solid #141414',
                          borderRadius: '8px',
                          marginBottom: '7px',
                        }}
                      >
                        <p
                          style={{
                            fontSize: '12px',
                            color: '#444',
                            lineHeight: '1.7',
                            fontStyle: 'italic',
                          }}
                        >
                          "{q}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
              <Card
                title="Stress Relief Techniques"
                badge="Science-based"
                accent="#22c55e"
              >
                {[
                  {
                    title: 'Box Breathing',
                    desc: '4-4-6 pattern activates parasympathetic nervous system in under 2 minutes',
                    color: '#818cf8',
                  },
                  {
                    title: '5-4-3-2-1 Grounding',
                    desc: 'Name 5 things you see 4 you hear 3 you touch 2 you smell 1 you taste',
                    color: '#22c55e',
                  },
                  {
                    title: 'Progressive Muscle',
                    desc: 'Tense each muscle group for 5 seconds then release from toes upward to forehead',
                    color: '#38bdf8',
                  },
                  {
                    title: 'Cold Water Trick',
                    desc: 'Splash cold water on face to activate dive reflex and calm anxiety fast',
                    color: '#f59e0b',
                  },
                  {
                    title: '2-Minute Rule',
                    desc: 'If something takes less than 2 minutes do it NOW - clears mental backlog',
                    color: '#c084fc',
                  },
                ].map((t) => (
                  <div
                    key={t.title}
                    style={{
                      padding: '13px 15px',
                      background: '#0d0d0d',
                      border: `1px solid ${t.color}15`,
                      borderRadius: '10px',
                      borderLeft: `3px solid ${t.color}`,
                      marginBottom: '8px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#fff',
                        marginBottom: '4px',
                      }}
                    >
                      {t.title}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        color: '#3a3a3a',
                        lineHeight: '1.6',
                      }}
                    >
                      {t.desc}
                    </div>
                  </div>
                ))}
              </Card>
              <Card title="Guided Breathing" badge="Try now" accent="#818cf8">
                <BreathingExercise />
              </Card>
            </div>
          )}
          {section === 'games' && (
            <div className="sec">
              <Card title="Stress Smasher" badge="Combo mode" accent="#f59e0b">
                <div
                  style={{
                    padding: '9px 12px',
                    background: '#0d0d0d',
                    border: '1px solid #141414',
                    borderRadius: '8px',
                    marginBottom: '14px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '10px',
                      color: '#2a2a2a',
                      fontFamily: 'monospace',
                      letterSpacing: '1px',
                    }}
                  >
                    BYTE: Smash that brain yaar! Build combos for bonus
                    dopamine!
                  </p>
                </div>
                <StressClicker />
              </Card>
              <Card
                title="Memory Match"
                badge="Relax your mind"
                accent="#22c55e"
              >
                <div
                  style={{
                    padding: '9px 12px',
                    background: '#0d0d0d',
                    border: '1px solid #141414',
                    borderRadius: '8px',
                    marginBottom: '14px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '10px',
                      color: '#2a2a2a',
                      fontFamily: 'monospace',
                      letterSpacing: '1px',
                    }}
                  >
                    BYTE: Memory games shift focus away from anxiety. NICE
                    science!
                  </p>
                </div>
                <MemoryGame />
              </Card>
            </div>
          )}
          {section === 'music' && (
            <div className="sec">
              <Card
                title="Focus and Chill Sounds"
                badge="Web Audio"
                accent="#818cf8"
              >
                <div
                  style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'center',
                    marginBottom: '14px',
                  }}
                >
                  <div className="rfloat" style={{ flexShrink: 0 }}>
                    <Robot mood="Low" speaking={false} size={50} />
                  </div>
                  <div
                    style={{
                      padding: '10px 13px',
                      background: '#0d0d0d',
                      border: '1px solid #141414',
                      borderRadius: '8px',
                      flex: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: '12px',
                        color: '#3a3a3a',
                        lineHeight: '1.7',
                        fontStyle: 'italic',
                      }}
                    >
                      "Aree yaar the right sound drops cortisol in minutes. Pick
                      your vibe!"
                    </p>
                  </div>
                </div>
                <MusicPlayer />
              </Card>
              <Card title="Why Sound Helps" badge="Science" accent="#22c55e">
                {[
                  {
                    l: 'Rain / White Noise',
                    d: 'Masks distracting sounds, reduces cognitive load by about 40%',
                    c: '#818cf8',
                  },
                  {
                    l: 'Lo-Fi Music',
                    d: '60-70 BPM matches resting heart rate naturally promoting calm focus',
                    c: '#38bdf8',
                  },
                  {
                    l: 'Ocean Waves',
                    d: '1/f noise pattern synchronizes brainwaves toward relaxed state',
                    c: '#22c55e',
                  },
                  {
                    l: 'Nature Sounds',
                    d: 'Activates parasympathetic nervous system within 5 minutes',
                    c: '#f59e0b',
                  },
                ].map((t) => (
                  <div
                    key={t.l}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'flex-start',
                      marginBottom: '11px',
                    }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: t.c,
                        flexShrink: 0,
                        marginTop: '5px',
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: '12px',
                          fontWeight: '600',
                          color: '#444',
                          marginBottom: '2px',
                        }}
                      >
                        {t.l}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#222',
                          lineHeight: '1.6',
                        }}
                      >
                        {t.d}
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}
          <p
            style={{
              textAlign: 'center',
              color: '#111',
              fontSize: '9px',
              marginTop: '30px',
              fontFamily: 'monospace',
              letterSpacing: '2.5px',
            }}
          >
            MINDEASE - BYTE YOUR AI DOST{' '}
          </p>
        </div>
      </div>
    </>
  );
}
