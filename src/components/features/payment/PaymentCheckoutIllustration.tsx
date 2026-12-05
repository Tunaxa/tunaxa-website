export default function PaymentCheckoutIllustration() {
  return (
    <div
      className="relative w-full max-w-md mx-auto select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 520 440" className="w-full h-auto" role="presentation">
        <ellipse cx="260" cy="235" rx="205" ry="155" fill="#E8F2FA" fillOpacity="0.65" />

        <line x1="335" y1="24" x2="335" y2="74" stroke="#BDC4CE" strokeWidth="2" />
        <path d="M316 74 H354 L348 92 H322 Z" fill="#EFF5FB" stroke="#BDC4CE" strokeWidth="1.5" />
        <line x1="418" y1="24" x2="418" y2="62" stroke="#BDC4CE" strokeWidth="2" />
        <path d="M399 62 H437 L431 80 H405 Z" fill="#EFF5FB" stroke="#BDC4CE" strokeWidth="1.5" />

        <rect x="128" y="64" width="166" height="296" rx="22" fill="#142F55" />
        <rect x="137" y="76" width="148" height="272" rx="14" fill="#FDFEFF" />
        <rect x="137" y="76" width="148" height="32" rx="10" fill="#193E74" />
        <text x="211" y="96" textAnchor="middle" fill="#FDFEFF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          CHECKOUT
        </text>

        <line x1="166" y1="126" x2="256" y2="126" stroke="#BDC4CE" strokeWidth="2" />
        <circle cx="166" cy="126" r="5" fill="#193E74" />
        <circle cx="211" cy="126" r="5" fill="#2483B7" />
        <circle cx="256" cy="126" r="5" fill="#BDC4CE" />

        <rect x="156" y="150" width="110" height="58" rx="8" fill="#142F55" />
        <rect x="172" y="168" width="18" height="13" rx="2" fill="#EBD6AB" />
        <rect x="156" y="218" width="110" height="22" rx="5" fill="#EFF5FB" stroke="#BDC4CE" strokeWidth="1" />
        <text x="211" y="268" textAnchor="middle" fill="#8E9CB2" fontSize="9" fontWeight="600" fontFamily="sans-serif">
          TOTAL
        </text>
        <text x="211" y="288" textAnchor="middle" fill="#193E74" fontSize="18" fontWeight="700" fontFamily="sans-serif">
          $129.00
        </text>
        <rect x="166" y="302" width="90" height="24" rx="6" fill="#193E74" />

        <path d="M108 264 H174 L182 360 H100 Z" fill="#1D4D8E" />
        <path d="M126 264 C126 246 156 246 156 264" fill="none" stroke="#142F55" strokeWidth="3.5" />

        <path d="M394 314 H432 L426 360 H400 Z" fill="#193E74" />
        <path d="M412 314 C406 280 390 264 378 256 C394 260 406 278 412 298 C416 270 432 252 446 248 C436 272 422 290 412 314 Z" fill="#2483B7" />

        <circle cx="316" cy="116" r="15" fill="#F1C2A5" />
        <path d="M302 110 C306 96 330 98 332 112 C326 105 310 105 302 110 Z" fill="#142F55" />
        <path d="M294 146 C298 134 308 130 318 130 C330 130 340 136 342 150 L338 228 H292 Z" fill="#2D2F4B" />
        <path d="M292 228 H338 L342 350 H322 L316 272 L302 350 H282 Z" fill="#142F55" />

        <g transform="translate(318 152) rotate(-14)">
          <rect x="0" y="0" width="126" height="78" rx="10" fill="#1D4D8E" />
          <rect x="14" y="18" width="22" height="16" rx="3" fill="#EBD6AB" />
          <text x="14" y="54" fill="#FDFEFF" fontSize="11" fontWeight="600" fontFamily="monospace">
            5678 9012 3456
          </text>
        </g>

        <line x1="60" y1="360" x2="462" y2="360" stroke="#BDC4CE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
