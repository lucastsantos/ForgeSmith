const paths = {
  arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
  book: <path d="M12 6C9 4 5 4 2 4v15c4-1 7 0 10 1 3-1 6-2 10-1V4c-3 0-7 0-10 2Zm0 0v14" />,
  caret: <path d="m6 9 6 6 6-6" />,
  check: <path d="m4 12 5 5L20 6" strokeWidth="2.6" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  gold: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="6.6" strokeWidth=".9" />
      <path d="m12 7 3.4 5-3.4 5-3.4-5z" fill="currentColor" stroke="none" />
    </>
  ),
  shards: <path d="m12 1 8 7-8 15L4 8zM4 8h16m-8-7L9 8l3 15 3-15z" />,
  minus: <path d="M5 12h14" />,
  random: (
    <>
      <rect x="4" y="4" height="16" width="16" rx="3" transform="rotate(14 12 12)" />
      <path d="M9 7h.2M7 14.8h.2M12 12h.2M16.8 9h.2M15 17h.2" strokeWidth="2.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10" cy="10" r="6.7" />
      <path d="m15.2 15.2 5.3 5.3" />
    </>
  ),
  star: <path d="m12 0 2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" fill="currentColor" stroke="none" />,
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className={`icon icon-${name}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
