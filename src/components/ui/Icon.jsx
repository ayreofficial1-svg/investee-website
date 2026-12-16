const ICONS = {
  zoom: (
    <>
      <circle cx="10.5" cy="10.5" r="6.75" />
      <path d="M15.5 15.5 21 21M8 10.5h5M10.5 8v5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
    </>
  ),
  broker: <path d="m2.5 8 9.5-5 9.5 5v1H2.5zM5.5 12v5m4.3-5v5m4.4-5v5m4.3-5v5M3 20.5h18" />,
  history: <path d="M3 4v5h5M3.5 9a9 9 0 1 1 .4 7M12 7v5l3 2" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4" />
    </>
  ),
  graduation: <path d="m2 9 10-5 10 5-10 5zM6 11v5.5a10 10 0 0 0 12 0V11m4-2v7" />,
  type: <path d="M2 7V5h12v2M8 5v14m-3 0h6m2-7v-1h9v1m-4.5-1v8m-2 0h4" />,
  idea: <path d="M9 17c0-4-4-4-4-8a7 7 0 0 1 14 0c0 4-4 4-4 8zM10 21h4m-2-4v-5l-2-2m2 2 2-2" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5V12l3.5 2" />
    </>
  ),
  compare: <path d="M3 7h17l-4-4m5 14H4l4 4M20 7l-4 4M4 17l4-4" />,
  chart: <path d="M4 4v16h16M8 14l4-4 3 3 5-6" />,
  'profile-silhouette': (
    <g fill="currentColor" stroke="none">
      <circle cx="12" cy="7.25" r="3.75" />
      <path d="M4.5 20v-1.5a7.5 7.5 0 0 1 15 0V20z" />
    </g>
  ),
  bell: (
    <>
      <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </>
  ),
  report: (
    <>
      <path d="M7 3h8l4 4v14H7z" />
      <path d="M15 3v4h4" />
      <path d="M10 12h6M10 16h6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
      <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  mail: (
    <>
      <path d="M4 6h16v12H4z" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M5 12h14M12 5v14" />,
  minus: <path d="M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

export default function Icon({ name, size = 24, className = '' }) {
  const shape = ICONS[name];
  if (!shape) return null;
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shape}
    </svg>
  );
}
