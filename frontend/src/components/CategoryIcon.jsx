const ICONS = {
  0: ( // CPU
    <>
      <rect x="12" y="12" width="24" height="24" rx="3" />
      <rect x="18" y="18" width="12" height="12" rx="1.5" />
      <path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" />
    </>
  ),
  1: ( // Pllakë amë
    <>
      <rect x="7" y="7" width="34" height="34" rx="3" />
      <rect x="13" y="13" width="10" height="10" rx="1.5" />
      <path d="M29 12v14M33 12v14M13 30h22M13 35h16" />
    </>
  ),
  2: ( // RAM
    <>
      <rect x="4" y="16" width="40" height="14" rx="2" />
      <path d="M9 20h5v6H9zM17 20h5v6h-5zM26 20h5v6h-5zM34 20h5v6h-5z" />
      <path d="M8 34h14M26 34h14" />
    </>
  ),
  3: ( // GPU
    <>
      <rect x="4" y="13" width="36" height="20" rx="3" />
      <circle cx="16" cy="23" r="6" />
      <circle cx="30" cy="23" r="6" />
      <path d="M40 17h4v12h-4M8 33v4h18v-4" />
    </>
  ),
  4: ( // Ruajtje
    <>
      <rect x="6" y="18" width="36" height="12" rx="2" />
      <path d="M11 22h8v4h-8zM23 22h8v4h-8z" />
      <circle cx="37.5" cy="24" r="1.5" />
    </>
  ),
  5: ( // PSU
    <>
      <rect x="6" y="10" width="36" height="28" rx="3" />
      <circle cx="20" cy="24" r="8" />
      <path d="M14 24h12M20 18v12" />
      <rect x="32" y="16" width="6" height="8" rx="1" />
      <path d="M33 30h4" />
    </>
  ),
  6: ( // Kuti
    <>
      <rect x="13" y="5" width="22" height="38" rx="3" />
      <rect x="17" y="10" width="14" height="20" rx="1.5" />
      <circle cx="24" cy="36" r="2" />
    </>
  ),
  7: ( // Ftohës
    <>
      <path d="M12 8h24M12 13h24M12 18h24M12 23h24M12 28h24" />
      <path d="M20 8v26M28 8v26" />
      <rect x="16" y="34" width="16" height="6" rx="1.5" />
    </>
  ),
};

export default function CategoryIcon({ category, size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[category] ?? ICONS[0]}
    </svg>
  );
}