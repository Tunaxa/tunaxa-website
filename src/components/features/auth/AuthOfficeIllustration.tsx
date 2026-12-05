export default function AuthOfficeIllustration() {
  return (
    <div
      className="relative w-full max-w-lg mx-auto select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 560 440" className="w-full h-auto" role="presentation">
        {/* Soft background halo */}
        <ellipse cx="285" cy="240" rx="220" ry="165" fill="#E8F2FA" fillOpacity="0.65" />

        {/* Hanging pendant lights */}
        <line x1="175" y1="20" x2="175" y2="68" stroke="#BDC4CE" strokeWidth="2" />
        <path d="M155 68 H195 L188 86 H162 Z" fill="#EFF5FB" stroke="#BDC4CE" strokeWidth="1.5" />
        <line x1="395" y1="20" x2="395" y2="58" stroke="#BDC4CE" strokeWidth="2" />
        <path d="M375 58 H415 L408 76 H382 Z" fill="#EFF5FB" stroke="#BDC4CE" strokeWidth="1.5" />

        {/* Framed wall accents & clock */}
        <rect x="85" y="105" width="46" height="60" rx="4" fill="#FDFEFF" stroke="#BDC4CE" strokeWidth="1.5" />
        <rect x="95" y="117" width="26" height="22" rx="2" fill="#E8F2FA" />
        <circle cx="468" cy="126" r="24" fill="#FDFEFF" stroke="#BDC4CE" strokeWidth="1.5" />
        <line x1="468" y1="126" x2="468" y2="112" stroke="#1D4D8E" strokeWidth="2" strokeLinecap="round" />
        <line x1="468" y1="126" x2="479" y2="126" stroke="#2483B7" strokeWidth="2" strokeLinecap="round" />

        {/* Plant on left */}
        <path d="M58 310 H94 L88 358 H64 Z" fill="#193E74" />
        <path d="M76 310 C76 280 56 260 44 252 C62 254 74 274 76 292 C78 266 96 246 110 242 C100 264 88 282 76 310 Z" fill="#1D4D8E" />
        <path d="M76 310 C68 286 58 274 42 274 C56 286 68 298 76 310 Z" fill="#2483B7" />

        {/* Office desk & monitor with Tunaxa mark */}
        <rect x="330" y="238" width="165" height="10" rx="3" fill="#2D2F4B" />
        <rect x="348" y="248" width="10" height="110" fill="#193E74" />
        <rect x="468" y="248" width="10" height="110" fill="#193E74" />
        <rect x="385" y="158" width="104" height="68" rx="6" fill="#142F55" />
        <rect x="431" y="226" width="12" height="12" fill="#2D2F4B" />
        <rect x="415" y="235" width="44" height="4" rx="2" fill="#2D2F4B" />
        {/* Tunaxa "T" emblem on monitor */}
        <path d="M423 180 H451 L446 187 H439 L433 206 H425 L431 187 H420 Z" fill="#FDFEFF" />

        {/* Left person (greeting) */}
        <circle cx="152" cy="144" r="16" fill="#C98A6B" />
        <path d="M138 138 C142 124 166 126 168 140 C162 132 146 132 138 138 Z" fill="#142F55" />
        <path d="M126 172 C126 164 134 160 152 160 C168 160 176 166 180 178 L194 214 L182 222 L168 194 L168 250 H130 V172 Z" fill="#1D4D8E" />
        <path d="M130 250 H168 L178 352 H158 L149 278 L136 352 H116 Z" fill="#2D2F4B" />
        {/* Briefcase */}
        <rect x="166" y="236" width="38" height="28" rx="4" fill="#193E74" />
        <path d="M178 236 V230 H192 V236" fill="none" stroke="#193E74" strokeWidth="3" />

        {/* Center person (handshake) */}
        <circle cx="246" cy="152" r="15" fill="#F1C2A5" />
        <path d="M231 148 C232 132 260 132 262 152 L262 172 H256 C256 156 248 148 231 148 Z" fill="#100F14" />
        <path d="M222 178 C224 168 234 164 246 164 C260 164 270 172 272 184 L268 248 H226 L210 218 L192 218 L196 206 L222 204 Z" fill="#193E74" />
        <path d="M226 248 H268 L280 352 H260 L248 278 L234 352 H214 Z" fill="#142F55" />

        {/* Right person (clipboard) */}
        <circle cx="322" cy="144" r="16" fill="#C98A6B" />
        <path d="M308 136 C312 124 334 124 338 138 C330 132 316 132 308 136 Z" fill="#142F55" />
        <path d="M294 176 C298 164 310 160 322 160 C338 160 348 168 350 182 L346 250 H298 Z" fill="#2D2F4B" />
        <path d="M298 250 H346 L348 352 H328 L322 280 L314 352 H294 Z" fill="#BDC4CE" />
        <rect x="282" y="198" width="26" height="34" rx="3" fill="#142F55" />
        <rect x="287" y="204" width="16" height="22" rx="1.5" fill="#FDFEFF" />

        {/* Chat bubbles */}
        <circle cx="176" cy="108" r="14" fill="#193E74" />
        <circle cx="212" cy="118" r="16" fill="#FDFEFF" stroke="#BDC4CE" strokeWidth="1.5" />
        <circle cx="206" cy="118" r="2" fill="#1D4D8E" />
        <circle cx="212" cy="118" r="2" fill="#1D4D8E" />
        <circle cx="218" cy="118" r="2" fill="#1D4D8E" />

        {/* Ground line */}
        <line x1="40" y1="358" x2="515" y2="358" stroke="#BDC4CE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
