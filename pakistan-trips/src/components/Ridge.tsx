// A single line drawing for the dark and light sections of the public site.
export default function Ridge({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 480 146"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <circle cx="300" cy="52" r="28" fill="#eab04d" stroke="none" />
      <g opacity=".55">
        <path d="M26 110 74 74l10 4 23-18 40 22 19-22 11 3 22-27 24 18m47 26 26-20 6 5 23-16 36 25 11-4 47 36" />
        <path d="m93 72 12-4 5 5 6-4 15 5m40-11 13 5 13-23 10 7 5-3M310 64l8-2 6-7 3 5 14 1" />
        <path d="M59 48h47m-67 6h32m260-25h47m-24-6h43" />
      </g>
      <path d="m3 122 54-12 17-8 23-4 47-32 14 12 14-6 11 8 31-41 8-2 18-25 15 23 8 4 36 46 13-9 13 4 27-18 29 28 17-4 45 26 34 10" />
      <path d="m117 99 27-33 4 18 10-6 4 13 10-19 9 16m-16 11 18-19m15-2 15-24 5 3 12-20 5 4 5-29 4 26 7 8 4-11 17 41 8-4 6 15 13-2 13 13m3-11 10-7 11 8 16-26-4 29 9-5 14 15m10-11 17 12" />
      <path
        opacity=".55"
        d="m185 104 41-42-9 19 21-32-5 26 8-7 2 18 7-19 10 24 5-17 11 16m-68 4-12 10m53-22 5 17m37-9 12 9m40-8-14 12"
      />
      <path d="M25 127h198m32 0h200M60 135h91m174 0h97M142 141h71m54 0h36" />
      <path className="ridge-trail" d="M79 120c35-22 101-11 147-5s83-14 159 1" strokeDasharray="4 6" />
      <circle cx="78" cy="120" r="3" />
      <circle cx="387" cy="116" r="3" />
    </svg>
  );
}
