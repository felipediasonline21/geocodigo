const ARTES = {
  malu(expressao = 'explicando') {
    const boca = expressao === 'comemorando'
      ? '<path d="M53 73 Q64 84 75 73 Z" fill="#FFFFFF" stroke="#4A2B15" stroke-width="2.2"/>'
      : expressao === 'pensativa'
        ? '<path d="M57 76 Q64 73 71 76" fill="none" stroke="#4A2B15" stroke-width="2.6" stroke-linecap="round"/>'
        : '<path d="M54 74 Q64 81 74 74" fill="none" stroke="#4A2B15" stroke-width="2.6" stroke-linecap="round"/>';

    const sobrancelhas = expressao === 'pensativa'
      ? '<path d="M47 54 Q53 50 59 54" stroke="#1F1410" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M69 51 Q75 48 81 52" stroke="#1F1410" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
      : '<path d="M47 53 Q53 49 59 53" stroke="#1F1410" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M69 53 Q75 49 81 53" stroke="#1F1410" stroke-width="2.5" fill="none" stroke-linecap="round"/>';

    const brilho = expressao === 'comemorando'
      ? '<text x="12" y="34" font-size="18">✨</text><text x="98" y="32" font-size="18">⭐</text>'
      : '';

    return `
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
        <circle cx="64" cy="64" r="60" fill="#E8F5E9" stroke="#2E7D32" stroke-width="3"/>
        ${brilho}
        <g fill="#1F1410">
          <circle cx="64" cy="46" r="30"/>
          <circle cx="46" cy="28" r="14"/>
          <circle cx="64" cy="23" r="15"/>
          <circle cx="82" cy="28" r="14"/>
          <circle cx="36" cy="44" r="14"/>
          <circle cx="92" cy="44" r="14"/>
          <circle cx="33" cy="60" r="13"/>
          <circle cx="95" cy="60" r="13"/>
          <circle cx="38" cy="75" r="11"/>
          <circle cx="90" cy="75" r="11"/>
        </g>
        <rect x="57" y="80" width="14" height="16" rx="4" fill="#6B3F22"/>
        <path d="M28 118 C32 92, 96 92, 100 118 Z" fill="#D7B889"/>
        <path d="M52 94 L64 118 L76 94 Z" fill="#2E7D32"/>
        <circle cx="64" cy="108" r="7" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
        <polygon points="64,103 66,108 64,113 62,108" fill="#D32F2F"/>
        <circle cx="40" cy="64" r="5" fill="#7D4E2D"/>
        <circle cx="88" cy="64" r="5" fill="#7D4E2D"/>
        <circle cx="39" cy="71" r="3.6" fill="none" stroke="#F59E0B" stroke-width="2"/>
        <circle cx="89" cy="71" r="3.6" fill="none" stroke="#F59E0B" stroke-width="2"/>
        <circle cx="64" cy="62" r="23" fill="#7D4E2D"/>
        <path d="M41 49 Q64 35 87 49" fill="none" stroke="#2E7D32" stroke-width="6" stroke-linecap="round"/>
        <g fill="#1F1410">
          <circle cx="47" cy="45" r="4.5"/>
          <circle cx="57" cy="41" r="4.5"/>
          <circle cx="71" cy="41" r="4.5"/>
          <circle cx="81" cy="45" r="4.5"/>
        </g>
        <circle cx="54" cy="61" r="3.5" fill="#140D09"/>
        <circle cx="74" cy="61" r="3.5" fill="#140D09"/>
        <circle cx="55.2" cy="59.8" r="1.2" fill="#FFFFFF"/>
        <circle cx="75.2" cy="59.8" r="1.2" fill="#FFFFFF"/>
        <path d="M62 66 Q64 69 66 66" fill="none" stroke="#5C361C" stroke-width="2" stroke-linecap="round"/>
        ${sobrancelhas}
        ${boca}
      </svg>
    `;
  },

  miniMalu: `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#2E7D32" stroke-width="3"/>
      <g fill="#1F1410">
        <circle cx="32" cy="24" r="14"/>
        <circle cx="20" cy="29" r="9"/>
        <circle cx="44" cy="29" r="9"/>
        <circle cx="19" cy="39" r="8"/>
        <circle cx="45" cy="39" r="8"/>
      </g>
      <circle cx="32" cy="36" r="14" fill="#7D4E2D"/>
      <path d="M18 28 Q32 20 46 28" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
      <circle cx="27" cy="35" r="2.2" fill="#140D09"/>
      <circle cx="37" cy="35" r="2.2" fill="#140D09"/>
      <path d="M27 42 Q32 46 37 42" fill="none" stroke="#4A2B15" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  floresta: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="38" width="8" height="18" rx="2" fill="#795548"/>
      <circle cx="32" cy="26" r="16" fill="#2E7D32"/>
      <circle cx="22" cy="32" r="11" fill="#388E3C"/>
      <circle cx="42" cy="32" r="11" fill="#1B5E20"/>
    </svg>
  `,

  cidade: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,12 10,30 54,30" fill="#C0392B"/>
      <rect x="16" y="30" width="32" height="24" fill="#F9FAFB" stroke="#9CA3AF" stroke-width="2"/>
      <rect x="27" y="40" width="10" height="14" fill="#8D6E63"/>
      <rect x="19" y="34" width="6" height="6" fill="#64B5F6"/>
      <rect x="39" y="34" width="6" height="6" fill="#64B5F6"/>
    </svg>
  `,

  rio: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 24 Q20 16 32 24 T56 24" fill="none" stroke="#E3F2FD" stroke-width="4" stroke-linecap="round"/>
      <path d="M8 40 Q20 32 32 40 T56 40" fill="none" stroke="#BBDEFB" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,

  montanha: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="24,14 6,52 42,52" fill="#78716C"/>
      <polygon points="42,22 24,52 58,52" fill="#57534E"/>
      <polygon points="24,14 18,26 30,26" fill="#F8FAFC"/>
      <polygon points="42,22 37,31 47,31" fill="#E2E8F0"/>
    </svg>
  `,

  fabrica: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="11" r="4" fill="#CBD5E1"/>
      <circle cx="53" cy="7" r="3" fill="#E2E8F0"/>
      <rect x="44" y="16" width="8" height="20" fill="#64748B"/>
      <polygon points="10,34 22,24 22,34 34,24 34,34 54,34 54,54 10,54" fill="#475569"/>
      <rect x="16" y="40" width="7" height="7" fill="#FDE047"/>
      <rect x="28" y="40" width="7" height="7" fill="#FDE047"/>
      <rect x="40" y="40" width="7" height="7" fill="#FDE047"/>
    </svg>
  `,

  plantacao: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 48 Q32 42 54 48" stroke="#92400E" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M10 38 Q32 32 54 38" stroke="#92400E" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M10 28 Q32 22 54 28" stroke="#92400E" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g fill="#EAB308">
        <circle cx="18" cy="24" r="4.5"/><circle cx="32" cy="21" r="4.5"/><circle cx="46" cy="24" r="4.5"/>
        <circle cx="18" cy="34" r="4.5"/><circle cx="32" cy="31" r="4.5"/><circle cx="46" cy="34" r="4.5"/>
        <circle cx="18" cy="44" r="4.5"/><circle cx="32" cy="41" r="4.5"/><circle cx="46" cy="44" r="4.5"/>
      </g>
    </svg>
  `,

  escola: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="32,12 8,28 56,28" fill="#1D4ED8"/>
      <rect x="12" y="28" width="40" height="26" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <rect x="26" y="38" width="12" height="16" fill="#B45309"/>
      <rect x="16" y="32" width="7" height="7" fill="#60A5FA"/>
      <rect x="41" y="32" width="7" height="7" fill="#60A5FA"/>
      <circle cx="32" cy="22" r="4" fill="#FDE047"/>
    </svg>
  `,

  praca: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="#86EFAC" stroke="#22C55E" stroke-width="2"/>
      <circle cx="32" cy="32" r="10" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>
      <circle cx="32" cy="32" r="3.5" fill="#FFFFFF"/>
      <rect x="16" y="45" width="12" height="4" rx="1.5" fill="#92400E"/>
      <rect x="36" y="15" width="12" height="4" rx="1.5" fill="#92400E"/>
    </svg>
  `,

  estacao: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="21" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="5 4"/>
      <line x1="32" y1="16" x2="32" y2="48" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="22" y1="48" x2="42" y2="48" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="32" cy="18" r="5.5" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
      <path d="M22 25 Q32 32 42 25" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  fronteira: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="46" width="36" height="8" rx="4" fill="#B45309"/>
      <line x1="24" y1="14" x2="24" y2="48" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <polygon points="26,15 50,23 26,32" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
      <circle cx="24" cy="14" r="3.5" fill="#F59E0B"/>
    </svg>
  `,

  restrito: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="48" height="48" rx="10" fill="none" stroke="#DC2626" stroke-width="3" stroke-dasharray="6 4"/>
      <path d="M32 16 L46 22 V34 C46 42 39 48 32 51 C25 48 18 42 18 34 V22 Z" fill="#15803D" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="32" cy="31" r="6" fill="#86EFAC"/>
      <rect x="30" y="36" width="4" height="7" fill="#78350F"/>
    </svg>
  `,

  planalto: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <polygon points="6,52 16,22 48,22 58,52" fill="#B45309"/>
      <polygon points="16,22 48,22 45,28 19,28" fill="#F59E0B"/>
      <line x1="18" y1="36" x2="46" y2="36" stroke="#92400E" stroke-width="2.5" stroke-dasharray="5 3"/>
      <text x="32" y="17" text-anchor="middle" font-size="9" font-weight="900" fill="#78350F">PLANALTO</text>
    </svg>
  `,

  planicie: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="38" width="52" height="14" rx="4" fill="#4ADE80"/>
      <path d="M10 38 Q32 34 54 38" fill="none" stroke="#16A34A" stroke-width="3"/>
      <text x="32" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#166534">PLANÍCIE</text>
    </svg>
  `,

  depressao: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M6,24 L18,24 L25,46 L39,46 L46,24 L58,24 L58,54 L6,54 Z" fill="#A16207"/>
      <path d="M18,24 L25,46 L39,46 L46,24" fill="none" stroke="#FDE047" stroke-width="2.5"/>
      <text x="32" y="17" text-anchor="middle" font-size="8.2" font-weight="900" fill="#713F12">DEPRESSÃO</text>
    </svg>
  `,

  rioLimpo: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 22 Q20 14 32 22 T56 22" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M8 38 Q20 30 32 38 T56 38" fill="none" stroke="#E0F2FE" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="44" cy="48" r="4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="20" y="53" font-size="9" font-weight="900" fill="#0369A1">LIMPO</text>
    </svg>
  `,

  rioAssoreado: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="36" rx="22" ry="12" fill="#D97706"/>
      <ellipse cx="28" cy="34" rx="14" ry="7" fill="#F59E0B"/>
      <path d="M10 18 Q24 12 38 18 T56 18" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round"/>
      <text x="32" y="55" text-anchor="middle" font-size="7.5" font-weight="900" fill="#7C2D12">ASSOREADO</text>
    </svg>
  `,

  climaChuva: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <g fill="#475569">
        <circle cx="22" cy="24" r="10"/><circle cx="34" cy="20" r="12"/><circle cx="46" cy="25" r="9"/>
      </g>
      <line x1="20" y1="36" x2="16" y2="50" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="32" y1="36" x2="28" y2="50" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="44" y1="36" x2="40" y2="50" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `,

  climaSeca: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="28" r="12" fill="#F59E0B" stroke="#D97706" stroke-width="2.5"/>
      <g stroke="#EA580C" stroke-width="3" stroke-linecap="round">
        <line x1="32" y1="8" x2="32" y2="13"/><line x1="32" y1="43" x2="32" y2="48"/>
        <line x1="12" y1="28" x2="17" y2="28"/><line x1="47" y1="28" x2="52" y2="28"/>
        <line x1="18" y1="14" x2="21" y2="17"/><line x1="43" y1="39" x2="46" y2="42"/>
      </g>
      <path d="M12 52 L24 48 L36 53 L52 49" fill="none" stroke="#92400E" stroke-width="2.5"/>
    </svg>
  `,

  climaVento: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 24 H40 C48 24 48 14 40 14 C35 14 33 17 34 20" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
      <path d="M8 34 H48 C55 34 55 44 48 44 C43 44 41 41 42 38" fill="none" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 44 H32" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `,

  desmatamento: `
    <svg class="tile-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="34" width="12" height="18" rx="2" fill="#78350F"/>
      <ellipse cx="24" cy="34" rx="8" ry="3.5" fill="#FCD34D" stroke="#78350F" stroke-width="2"/>
      <rect x="38" y="38" width="10" height="14" rx="2" fill="#78350F"/>
      <ellipse cx="43" cy="38" rx="7" ry="3" fill="#FCD34D" stroke="#78350F" stroke-width="2"/>
      <polygon points="32,8 22,26 42,26" fill="#EF4444" stroke="#FFFFFF" stroke-width="2"/>
      <text x="32" y="23" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">!</text>
    </svg>
  `,

  rosaVentos: `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="24" fill="rgba(255,255,255,0.92)" stroke="#2E7D32" stroke-width="2"/>
      <polygon points="32,10 36,32 32,28 28,32" fill="#D32F2F"/>
      <polygon points="32,54 36,32 32,36 28,32" fill="#374151"/>
      <text x="28" y="19" font-size="9" font-weight="900" fill="#D32F2F">N</text>
      <text x="29" y="52" font-size="8" font-weight="800" fill="#374151">S</text>
      <text x="46" y="35" font-size="8" font-weight="800" fill="#374151">L</text>
      <text x="11" y="35" font-size="8" font-weight="800" fill="#374151">O</text>
    </svg>
  `
};