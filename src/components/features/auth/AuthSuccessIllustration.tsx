export default function AuthSuccessIllustration() {
  return (
    <div
      className="relative w-full max-w-xs mx-auto select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 280" className="w-full h-auto" role="presentation">
        <ellipse cx="180" cy="155" rx="145" ry="105" fill="#E8F2FA" fillOpacity="0.7" />

        <circle cx="118" cy="96" r="24" fill="none" stroke="#BDC4CE" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="6 5" />
        <circle cx="242" cy="190" r="18" fill="none" stroke="#BDC4CE" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="5 4" />

        <line x1="234" y1="54" x2="234" y2="128" stroke="#142F55" strokeWidth="3" strokeLinecap="round" />
        <path d="M234 56 L264 66 L234 78 Z" fill="#193E74" />

        <path
          d="M78 212 L198 148 L184 128 L256 126 L222 188 L208 168 L94 236 Z"
          fill="#193E74"
        />

        <circle cx="148" cy="74" r="11" fill="#C98A6B" />
        <path d="M138 70 C140 60 156 60 158 70 Z" fill="#142F55" />
        <path d="M134 90 C136 84 142 82 148 82 C156 82 162 86 164 94 L160 130 H136 Z" fill="#2483B7" />
        <path d="M136 130 H160 L156 174 H142 L146 146 L132 184 H118 Z" fill="#2D2F4B" />

        <circle cx="200" cy="64" r="11" fill="#F1C2A5" />
        <path d="M190 60 C192 50 208 50 210 60 Z" fill="#142F55" />
        <path d="M186 80 C188 74 194 72 200 72 C208 72 214 76 216 84 L212 120 H188 Z" fill="#142F55" />
        <path d="M188 120 H212 L218 158 H202 L198 136 L190 158 H176 Z" fill="#2D2F4B" />
        <rect x="212" y="102" width="20" height="16" rx="2.5" fill="#193E74" />
      </svg>
    </div>
  );
}
