import { useEffect, useId, useRef, useState } from 'react';
import { INITIAL_LEVELS, LEVEL_KEYS, rupees } from '../../lib/prices.js';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import Sheet from './Sheet.jsx';

const MIN_LEVEL = 80;
const MAX_LEVEL = 120;
const AXIS_START = 24;
const AXIS_WIDTH = 312;
const AXIS_Y = 36;
const ratio = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

export function PriceLadder({ copy, definitions }) {
  const ladder = useRef(null);
  const meaningId = useId();
  const [selected, setSelected] = useState('entry');
  const [open, setOpen] = useState(false);
  const [elapsed, setElapsed] = useState(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches || !('IntersectionObserver' in window)) return;

    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function draw(now) {
        if (!motion.matches) {
          setElapsed(null);
          return;
        }
        setElapsed(now - start);
        if (now - start < 500) frame = window.requestAnimationFrame(draw);
      }
      frame = window.requestAnimationFrame(draw);
    });
    observer.observe(ladder.current);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <p className="price-ladder__hint">{copy.ladderHint}</p>
      <div className="price-ladder" ref={ladder} role="group" aria-label={copy.chartLabel} data-reveal={elapsed !== null}>
        {LEVEL_KEYS.map((key, index) => {
          const price = INITIAL_LEVELS[key];
          const progress = elapsed === null ? 1 : Math.min(1, Math.max(0, (elapsed - index * 80) / 340));
          return (
            <button
              type="button"
              key={key}
              className={`price-level price-level--${key}`}
              aria-pressed={selected === key}
              aria-controls={meaningId}
              onClick={() => setSelected(key)}
            >
              {copy.levels[key]}
              <span className="price-level__line" />
              <span className="visually-hidden">{rupees.format(price)}</span>
              <strong aria-hidden="true">{rupees.format(price * (1 - (1 - progress) ** 3))}</strong>
            </button>
          );
        })}
      </div>
      <p className="price-ladder__meaning" id={meaningId} aria-live="polite" aria-atomic="true">
        <strong>{copy.levels[selected]}. </strong>{definitions.find(({ key }) => key === selected).description}
      </p>
      <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Icon name="chart" size={20} />{copy.title}
      </Button>
      {open && (
        <Sheet title={copy.title} closeLabel={copy.closeLabel} onClose={() => setOpen(false)}>
          <PriceLevelsDemo copy={copy} mobile definitions={definitions} initialSelection={selected} />
        </Sheet>
      )}
    </>
  );
}

const xAt = (value) => AXIS_START + ((value - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * AXIS_WIDTH;

function chartX(event) {
  const svg = event.currentTarget;
  const matrix = svg.getScreenCTM();
  if (!matrix) return null;
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(matrix.inverse()).x;
}

function levelBounds({ stop, entry, exit }) {
  return { stop: [MIN_LEVEL, entry - 1], entry: [stop + 1, exit - 1], exit: [entry + 1, MAX_LEVEL] };
}

function RiskGauge({ riskShare }) {
  const arc = 'M15 69 A59 59 0 0 1 133 69';
  return (
    <svg className="research-gauge" viewBox="0 0 148 80" aria-hidden="true">
      <path className="research-gauge__cool" d={arc} />
      <path className="research-gauge__warm" d={arc} pathLength="100" strokeDasharray={`${riskShare * 100} 100`} />
      <g className="research-gauge__needle" transform={`rotate(${riskShare * 180 - 90} 74 69)`}>
        <path d="M70 68 L74 19 L78 68 Z" />
      </g>
      <circle className="research-gauge__hub" cx="74" cy="69" r="6" />
    </svg>
  );
}

function DesktopPrices({ copy, levels, setLevel, bounds }) {
  const drag = useRef(null);
  const controlsId = useId();
  const chartTitleId = useId();

  function startDrag(event) {
    if (event.button !== 0 || drag.current || !event.target.closest('[data-level]')) return;
    const x = chartX(event);
    if (x == null) return;

    // The touch targets overlap when neighbouring prices are close.
    const distance = (key) => Math.abs(xAt(levels[key]) - x);
    const key = LEVEL_KEYS.reduce((a, b) => distance(a) <= distance(b) ? a : b);
    event.preventDefault();
    drag.current = { key, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const moving = drag.current;
    if (!moving || moving.pointerId !== event.pointerId) return;

    const x = chartX(event);
    if (x == null) return;
    setLevel(moving.key, MIN_LEVEL + ((x - AXIS_START) / AXIS_WIDTH) * (MAX_LEVEL - MIN_LEVEL));
  }

  function endDrag(event) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  return (
    <>
      <svg
        className="research-diagram__chart"
        viewBox="0 0 360 72"
        role="img"
        aria-labelledby={chartTitleId}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      >
        <title id={chartTitleId}>{copy.chartLabel}</title>
        <line className="research-diagram__axis" x1={AXIS_START} x2={AXIS_START + AXIS_WIDTH} y1={AXIS_Y} y2={AXIS_Y} />
        <line className="research-diagram__risk" x1={xAt(levels.stop)} x2={xAt(levels.entry)} y1={AXIS_Y} y2={AXIS_Y} />
        <line className="research-diagram__reward" x1={xAt(levels.entry)} x2={xAt(levels.exit)} y1={AXIS_Y} y2={AXIS_Y} />
        {LEVEL_KEYS.map((key) => (
          <g key={key} className={`research-diagram__handle research-diagram__handle--${key}`} data-level={key}>
            <circle className="research-diagram__hit" cx={xAt(levels[key])} cy={AXIS_Y} r="24" />
            <circle className="research-diagram__dot" cx={xAt(levels[key])} cy={AXIS_Y} r="7" />
          </g>
        ))}
        <text x={AXIS_START - 12} y="67">{rupees.format(MIN_LEVEL)}</text>
        <text x={AXIS_START + AXIS_WIDTH + 12} y="67" textAnchor="end">{rupees.format(MAX_LEVEL)}</text>
      </svg>

      <fieldset className="research-diagram__controls">
        <legend className="visually-hidden">{copy.controlsLabel}</legend>
        {LEVEL_KEYS.map((key) => (
          <label className={`research-diagram__control research-diagram__control--${key}`} htmlFor={`${controlsId}-${key}`} key={key}>
            <span>{copy.levels[key]}</span>
            <span aria-hidden="true">{rupees.format(levels[key])}</span>
            <input
              id={`${controlsId}-${key}`}
              aria-label={copy.levels[key]}
              type="range"
              min={bounds[key][0]}
              max={bounds[key][1]}
              value={levels[key]}
              aria-valuetext={rupees.format(levels[key])}
              onChange={(event) => setLevel(key, Number(event.currentTarget.value))}
            />
          </label>
        ))}
      </fieldset>
    </>
  );
}

function MobilePrices({ copy, definitions, levels, setLevel, bounds, initialSelection }) {
  const [selected, setSelected] = useState(initialSelection);
  const meaningId = useId();
  const label = copy.levels[selected];
  const value = levels[selected];
  const [min, max] = bounds[selected];

  return (
    <fieldset className="price-picker">
      <legend className="visually-hidden">{copy.controlsLabel}</legend>
      <div className="price-picker__levels">
        {LEVEL_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === selected}
            onClick={() => setSelected(key)}
          >
            {copy.levels[key]}
            <strong>{rupees.format(levels[key])}</strong>
          </button>
        ))}
      </div>
      <div className="price-picker__adjust">
        <button
          type="button"
          aria-label={copy.decrease.replace('{level}', label)}
          aria-disabled={value <= min}
          onClick={() => value > min && setLevel(selected, value - 1)}
        >
          <Icon name="minus" size={20} />
        </button>
        <input
          aria-label={label}
          aria-describedby={meaningId}
          aria-valuetext={rupees.format(value)}
          type="range"
          min={min}
          max={max}
          value={value}
          disabled={min === max}
          onChange={(event) => setLevel(selected, Number(event.currentTarget.value))}
        />
        <button
          type="button"
          aria-label={copy.increase.replace('{level}', label)}
          aria-disabled={value >= max}
          onClick={() => value < max && setLevel(selected, value + 1)}
        >
          <Icon name="plus" size={20} />
        </button>
      </div>
      <p id={meaningId} aria-live="polite">
        <strong>{label}. </strong>{definitions.find((item) => item.key === selected).description}
        {min === max && <> {copy.fixed}</>}
      </p>
    </fieldset>
  );
}

export default function PriceLevelsDemo({ copy, mobile, definitions, initialSelection = 'entry' }) {
  const [levels, setLevels] = useState(INITIAL_LEVELS);
  const bounds = levelBounds(levels);
  const risk = levels.entry - levels.stop;
  const reward = levels.exit - levels.entry;
  const exampleValues = { ...levels, risk, reward };
  const example = copy.example.replace(/\{(stop|entry|exit|risk|reward)\}/g, (_, key) => rupees.format(exampleValues[key]));

  function setLevel(key, value) {
    setLevels((previous) => {
      const [min, max] = levelBounds(previous)[key];
      const next = Math.min(max, Math.max(min, Math.round(value)));
      return next === previous[key] ? previous : { ...previous, [key]: next };
    });
  }

  return (
    <div id={mobile ? undefined : 'prices'} className={mobile ? 'research-diagram' : 'research-diagram research-diagram--row'}>
      <div className="research-diagram__inputs">
        {!mobile && <h3>{copy.title}</h3>}
        <p>{mobile ? copy.mobileDescription : copy.description}</p>
        {mobile ? (
          <MobilePrices
            copy={copy}
            definitions={definitions}
            levels={levels}
            setLevel={setLevel}
            bounds={bounds}
            initialSelection={initialSelection}
          />
        ) : (
          <DesktopPrices copy={copy} levels={levels} setLevel={setLevel} bounds={bounds} />
        )}
      </div>

      <div className="research-diagram__results">
        <div className="research-diagram__summary">
          <dl>
            <div>
              <dt>{mobile ? copy.mobileRiskLabel : copy.riskLabel}</dt>
              <dd>{rupees.format(risk)}</dd>
            </div>
            <div>
              <dt>{mobile ? copy.mobileRewardLabel : copy.rewardLabel}</dt>
              <dd>{rupees.format(reward)}</dd>
            </div>
          </dl>
          <div className="research-diagram__ratio">
            <RiskGauge riskShare={risk / (risk + reward)} />
            <span>{copy.gaugeLabel}</span>
            <strong>1 : {ratio.format(reward / risk)}</strong>
          </div>
        </div>

        <p className="research-diagram__example" aria-live="polite" aria-atomic="true">{example}</p>
        <p className="research-diagram__guide">{copy.gaugeGuide}</p>
        <div className="research-diagram__footer">
          <p>{copy.note}</p>
          <button type="button" onClick={() => setLevels(INITIAL_LEVELS)}>{copy.reset}</button>
        </div>
      </div>
    </div>
  );
}
