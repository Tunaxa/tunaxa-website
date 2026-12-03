export default function AuthSecurityIllustration() {
  return (
    <div
      className="relative w-full max-w-lg mx-auto select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 560 420" className="w-full h-auto" role="presentation">
        {/* Soft background glow */}
        <ellipse cx="280" cy="225" rx="220" ry="155" fill="#E8F2FA" fillOpacity="0.65" />

        {/* Subtle globe in background */}
        <circle cx="385" cy="130" r="38" fill="none" stroke="#BDC4CE" strokeOpacity="0.55" strokeWidth="1.5" />
        <ellipse cx="385" cy="130" rx="18" ry="38" fill="none" stroke="#BDC4CE" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="347" y1="130" x2="423" y2="130" stroke="#BDC4CE" strokeOpacity="0.55" strokeWidth="1.5" />

        {/* Padlock shield */}
        <path
          d="M150 78 L184 92 V124 C184 146 168 162 150 170 C132 162 116 146 116 124 V92 Z"
          fill="#E2E8F0"
          stroke="#BDC4CE"
          strokeWidth="1.5"
        />
        <rect x="139" y="118" width="22" height="18" rx="3" fill="#FDFEFF" />
        <path d="M144 118 V112 C144 108 156 108 156 112 V118" fill="none" stroke="#FDFEFF" strokeWidth="2.5" />

        {/* Plant behind laptop */}
        <path d="M188 265 C186 232 170 212 158 206 C174 210 184 228 188 248 C192 222 206 206 218 202 C208 224 198 244 188 265 Z" fill="#193E74" />

        {/* Laptop body */}
        <rect x="210" y="138" width="236" height="156" rx="10" fill="#2D2F4B" />
        <rect x="220" y="148" width="216" height="134" rx="4" fill="#FDFEFF" />
        <path d="M188 294 H468 L458 310 H198 Z" fill="#CBD5E1" />
        <rect x="302" y="294" width="52" height="5" rx="2" fill="#94A3B8" />

        {/* Security modal card inside laptop */}
        <g transform="translate(328 216) rotate(-7) translate(-66 -54)">
          <rect x="0" y="10" width="132" height="96" rx="8" fill="#193E74" />
          <circle cx="66" cy="14" r="18" fill="#FDFEFF" stroke="#193E74" strokeWidth="3" />
          <circle cx="66" cy="10" r="5" fill="#193E74" />
          <path d="M55 24 C57 18 75 18 77 24" fill="#193E74" />
          <rect x="20" y="42" width="92" height="10" rx="3" fill="#FDFEFF" />
          <rect x="20" y="60" width="92" height="10" rx="3" fill="#FDFEFF" />
          <rect x="44" y="79" width="44" height="14" rx="4" fill="#2483B7" />
        </g>

        {/* Warning triangle */}
        <path d="M432 98 L474 170 H390 Z" fill="#193E74" />
        <rect x="429.5" y="122" width="5" height="24" rx="2.5" fill="#FDFEFF" />
        <circle cx="432" cy="155" r="3" fill="#FDFEFF" />

        {/* Character on left */}
        <circle cx="116" cy="176" r="14" fill="#C98A6B" />
        <path d="M102 170 C106 158 130 158 134 170 H144 L132 166 C126 160 110 160 102 170 Z" fill="#100F14" />
        <path d="M96 202 C98 192 108 190 118 190 C130 190 138 196 142 208 L156 226 L146 234 L130 218 L128 256 H92 Z" fill="#142F55" />
        <path d="M92 256 H128 L142 328 H122 L110 278 L98 328 H78 Z" fill="#2D2F4B" />
        <path d="M148 228 L174 134" stroke="#100F14" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M174 134 Q220 176 266 196" fill="none" stroke="#8E9CB2" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Ground line */}
        <line x1="60" y1="328" x2="490" y2="328" stroke="#BDC4CE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
