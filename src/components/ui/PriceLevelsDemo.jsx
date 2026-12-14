import { useEffect, useId, useRef, useState } from 'react';

const MIN_LEVEL = 80;
const MAX_LEVEL = 120;
const INITIAL_LEVELS = { stop: 92, entry: 100, exit: 112 };
const LEVEL_KEYS = Object.keys(INITIAL_LEVELS);
const AXIS_START = 24;
const AXIS_WIDTH = 312;
const AXIS_Y = 36;
const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });

const xAt = (value) => AXIS_START + ((value - MIN_LEVEL) / (MAX_LEVEL - MIN_LEVEL)) * AXIS_WIDTH;

function levelBounds({ stop, entry, exit }) {
  return { stop: [MIN_LEVEL, entry - 1], entry: [stop + 1, exit - 1], exit: [entry + 1, MAX_LEVEL] };
}

function RiskGauge({ exitShare }) {
  const gauge = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: 0.35 });

    if (gauge.current) observer.observe(gauge.current);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={gauge} className="research-gauge" viewBox="0 0 148 80" aria-hidden="true">
      <path className="research-gauge__track" d="M15 69 A59 59 0 0 1 133 69" />
      <path className="research-gauge__warm" d="M15 69 A59 59 0 0 1 74 10" />
      <path className="research-gauge__cool" d="M74 10 A59 59 0 0 1 133 69" />
      <g className={entered ? 'research-gauge__needle research-gauge__needle--entered' : 'research-gauge__needle'}>
        <g className="research-gauge__position" transform={`rotate(${exitShare * 180 - 90} 74 69)`}>
          <path d="M69 68 L74 22 L79 68 Z" />
        </g>
      </g>
      <circle className="research-gauge__hub" cx="74" cy="69" r="6" />
    </svg>
  );
}

export default function PriceLevelsDemo({ copy }) {
  const [levels, setLevels] = useState(INITIAL_LEVELS);
  const drag = useRef(null);
  const controlsId = useId();
  const chartTitleId = useId();
  const bounds = levelBounds(levels);
  const risk = levels.entry - levels.stop;
  const reward = levels.exit - levels.entry;
  const exampleValues = { ...levels, risk, reward };
  const example = copy.example.replace(/\{(stop|entry|exit|risk|reward)\}/g, (_, key) => format.format(exampleValues[key]));

  function setLevel(key, value) {
    setLevels((previous) => {
      const [min, max] = levelBounds(previous)[key];
      const next = Math.min(max, Math.max(min, Math.round(value)));
      return next === previous[key] ? previous : { ...previous, [key]: next };
    });
  }

  function startDrag(event) {
    const key = event.target.closest('[data-level]')?.dataset.level;
    if (event.button !== 0 || drag.current || !key) return;

    event.preventDefault();
    drag.current = { key, pointerId: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const moving = drag.current;
    if (!moving || moving.pointerId !== event.pointerId) return;

    const svg = event.currentTarget;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;

    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const x = point.matrixTransform(matrix.inverse()).x;
    setLevel(moving.key, MIN_LEVEL + ((x - AXIS_START) / AXIS_WIDTH) * (MAX_LEVEL - MIN_LEVEL));
  }

  function endDrag(event) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  return (
    <div className="research-diagram">
      <div className="research-diagram__heading">
        <span className="research-diagram__flag">{copy.exampleLabel}</span>
        <h4>{copy.title}</h4>
        <p>{copy.description}</p>
      </div>
      <svg
        className="research-diagram__chart"
        viewBox="0 0 360 76"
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
            <circle className="research-diagram__hit" cx={xAt(levels[key])} cy={AXIS_Y} r="18" />
            <circle className="research-diagram__dot" cx={xAt(levels[key])} cy={AXIS_Y} r="7" />
          </g>
        ))}
        <text x={AXIS_START} y="67">{format.format(MIN_LEVEL)}</text>
        <text x={AXIS_START + AXIS_WIDTH} y="67" textAnchor="end">{format.format(MAX_LEVEL)}</text>
      </svg>

      <fieldset className="research-diagram__controls">
        <legend>{copy.controlsLabel}</legend>
        {LEVEL_KEYS.map((key) => (
          <label className={`research-diagram__control research-diagram__control--${key}`} htmlFor={`${controlsId}-${key}`} key={key}>
            <span>{copy.levels[key]}</span>
            <span aria-hidden="true">{format.format(levels[key])}</span>
            <input
              id={`${controlsId}-${key}`}
              aria-label={copy.levels[key]}
              type="range"
              min={bounds[key][0]}
              max={bounds[key][1]}
              value={levels[key]}
              aria-valuetext={`${format.format(levels[key])} ${copy.units}`}
              onChange={(event) => setLevel(key, Number(event.currentTarget.value))}
            />
          </label>
        ))}
      </fieldset>

      <div className="research-diagram__summary">
        <dl>
          <div>
            <dt>{copy.riskLabel}</dt>
            <dd>{format.format(risk)} {copy.units}</dd>
          </div>
          <div>
            <dt>{copy.rewardLabel}</dt>
            <dd>{format.format(reward)} {copy.units}</dd>
          </div>
        </dl>
        <div className="research-diagram__ratio">
          <RiskGauge exitShare={reward / (risk + reward)} />
          <span>{copy.gaugeLabel}</span>
          <strong>{format.format(1)} : {format.format(reward / risk)}</strong>
        </div>
      </div>

      <p className="research-diagram__example">{example}</p>

      <div className="research-diagram__footer">
        <p>{copy.note}</p>
        <button type="button" onClick={() => setLevels(INITIAL_LEVELS)}>{copy.reset}</button>
      </div>
    </div>
  );
}
