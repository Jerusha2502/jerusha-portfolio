export function OrbitConceptIllustration() {
  return (
    <svg
      viewBox="0 0 380 230"
      className="project-svg"
      role="img"
      aria-label="Conceptual Android smartphone illustration for ORBIT Accessibility Application"
    >
      <defs>
        <linearGradient id="orbitBg" x1="0" y1="0" x2="380" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3EFFE" />
          <stop offset="100%" stopColor="#E0ECFF" />
        </linearGradient>
        <linearGradient id="orbitPhoneStroke" x1="120" y1="18" x2="260" y2="212" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="364" height="214" rx="18" fill="url(#orbitBg)" />
      <circle cx="72" cy="64" r="46" fill="#DDD6FE" fillOpacity="0.7" />
      <circle cx="312" cy="176" r="50" fill="#BFDBFE" fillOpacity="0.7" />

      {/* Floating accessibility cue pill */}
      <rect x="26" y="42" width="84" height="34" rx="12" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.5" />
      <circle cx="42" cy="59" r="6" fill="#7C3AED" />
      <rect x="54" y="53" width="44" height="5" rx="2.5" fill="#4C1D95" />
      <rect x="54" y="62" width="32" height="4" rx="2" fill="#94A3B8" />

      {/* Floating AI assist pill */}
      <rect x="268" y="136" width="88" height="36" rx="12" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
      <circle cx="285" cy="154" r="6" fill="#2563EB" />
      <rect x="297" y="148" width="46" height="5" rx="2.5" fill="#1E40AF" />
      <rect x="297" y="157" width="34" height="4" rx="2" fill="#94A3B8" />

      {/* Smartphone body */}
      <rect
        x="124"
        y="20"
        width="132"
        height="190"
        rx="24"
        fill="#FFFFFF"
        stroke="url(#orbitPhoneStroke)"
        strokeWidth="2.5"
      />
      <rect x="170" y="28" width="40" height="4.5" rx="2.25" fill="#CBD5E1" />

      {/* App header */}
      <rect x="136" y="41" width="108" height="24" rx="8" fill="#F5F3FF" />
      <circle cx="149" cy="53" r="5.5" fill="#7C3AED" />
      <rect x="160" y="50" width="46" height="6" rx="3" fill="#4C1D95" />

      {/* Accessible search + AI bar */}
      <rect x="136" y="72" width="108" height="28" rx="9" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="149" cy="86" r="5" stroke="#2563EB" strokeWidth="1.8" fill="none" />
      <line x1="152.5" y1="89.5" x2="156" y2="93" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="162" y="83" width="52" height="5.5" rx="2.75" fill="#1E3A8A" fillOpacity="0.65" />
      <rect x="220" y="79" width="16" height="14" rx="5" fill="#7C3AED" />

      {/* AI response bubble */}
      <rect x="136" y="107" width="108" height="38" rx="10" fill="#F8FAFC" stroke="#DDD6FE" strokeWidth="1.5" />
      <rect x="145" y="116" width="40" height="4.5" rx="2.25" fill="#7C3AED" />
      <rect x="145" y="125" width="88" height="4.5" rx="2.25" fill="#475569" />
      <rect x="145" y="133" width="64" height="4.5" rx="2.25" fill="#94A3B8" />

      {/* Large simplified navigation tiles */}
      <rect x="136" y="152" width="51" height="42" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.4" />
      <circle cx="161.5" cy="166" r="6" fill="#059669" />
      <rect x="146" y="178" width="31" height="4.5" rx="2.25" fill="#065F46" />

      <rect x="193" y="152" width="51" height="42" rx="10" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.4" />
      <circle cx="218.5" cy="166" r="6" fill="#6D28D9" />
      <rect x="203" y="178" width="31" height="4.5" rx="2.25" fill="#4C1D95" />
    </svg>
  );
}

export function DonationConceptIllustration() {
  return (
    <svg
      viewBox="0 0 380 230"
      className="project-svg"
      role="img"
      aria-label="Conceptual dashboard illustration for Donation Management Website"
    >
      <defs>
        <linearGradient id="donationBg" x1="0" y1="0" x2="380" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#FFF1F2" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="364" height="214" rx="18" fill="url(#donationBg)" />

      {/* Browser dashboard shell */}
      <rect x="28" y="22" width="324" height="186" rx="14" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
      <path d="M28 36a14 14 0 0 1 14-14h296a14 14 0 0 1 14 14v16H28V36Z" fill="#EFF6FF" />
      <circle cx="46" cy="37" r="4" fill="#F43F5E" />
      <circle cx="59" cy="37" r="4" fill="#FB923C" />
      <circle cx="72" cy="37" r="4" fill="#10B981" />
      <rect x="96" y="31" width="144" height="12" rx="6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1" />

      {/* Sidebar */}
      <rect x="40" y="64" width="66" height="130" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
      <rect x="49" y="76" width="48" height="9" rx="4.5" fill="#2563EB" />
      <rect x="49" y="94" width="40" height="6" rx="3" fill="#CBD5E1" />
      <rect x="49" y="108" width="44" height="6" rx="3" fill="#CBD5E1" />
      <rect x="49" y="122" width="36" height="6" rx="3" fill="#CBD5E1" />
      <rect x="49" y="164" width="48" height="18" rx="6" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.2" />

      {/* Metric summary cards */}
      <rect x="116" y="64" width="106" height="48" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" />
      <rect x="126" y="75" width="52" height="5" rx="2.5" fill="#1D4ED8" />
      <rect x="126" y="88" width="76" height="9" rx="4.5" fill="#2563EB" fillOpacity="0.8" />

      {/* Fraud detection alert card */}
      <rect x="230" y="64" width="108" height="48" rx="10" fill="#FFF1F2" stroke="#FB7185" strokeWidth="1.4" />
      <circle cx="244" cy="79" r="5" fill="#E11D48" />
      <rect x="254" y="76.5" width="56" height="5" rx="2.5" fill="#9F1239" />
      <rect x="239" y="90" width="84" height="9" rx="4.5" fill="#F43F5E" fillOpacity="0.82" />

      {/* MySQL transaction log rows */}
      <rect x="116" y="120" width="222" height="74" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />

      <rect x="126" y="132" width="88" height="6" rx="3" fill="#334155" />
      <rect x="284" y="130" width="42" height="10" rx="5" fill="#D1FAE5" />

      <rect x="126" y="152" width="104" height="6" rx="3" fill="#334155" />
      <rect x="284" y="150" width="42" height="10" rx="5" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1" />

      <rect x="126" y="172" width="76" height="6" rx="3" fill="#334155" />
      <rect x="284" y="170" width="42" height="10" rx="5" fill="#D1FAE5" />
    </svg>
  );
}
