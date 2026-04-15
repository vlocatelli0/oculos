export function SmartGlasses3DView() {
  return (
    <div className="bg-black/40 rounded-2xl p-8 border border-cyan-500/30">
      <h3 className="text-xl font-bold text-white mb-4">Vista Isométrica 3D</h3>
      <div className="flex items-center justify-center">
        <svg width="600" height="500" viewBox="0 0 600 500" className="drop-shadow-2xl">
          <defs>
            {/* Gradientes 3D aprimorados */}
            <linearGradient id="frame3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="30%" stopColor="#64748b" />
              <stop offset="70%" stopColor="#475569" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            
            <linearGradient id="frameDark" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id="lens3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.5" />
              <stop offset="30%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="70%" stopColor="#2563eb" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1e40af" stopOpacity="0.4" />
            </linearGradient>

            <radialGradient id="lensReflection">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#93c5fd" stopOpacity="0.4" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="circuit3D" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#065f46" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            <radialGradient id="chip3D">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6d28d9" />
            </radialGradient>

            <linearGradient id="battery3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            <filter id="shadow3D" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
              <feOffset dx="3" dy="6" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.5"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Base/Sombra projetada */}
          <ellipse cx="300" cy="460" rx="220" ry="35" fill="#000000" opacity="0.25"/>

          {/* HASTE DIREITA DETALHADA (perspectiva 3D melhorada) */}
          <g transform="translate(390, 180)">
            {/* Corpo principal da haste - camada inferior */}
            <path d="M 0 0 L 110 -25 L 110 -12 L 0 13 Z" fill="url(#frameDark)" opacity="0.7"/>
            
            {/* Corpo principal da haste - camada superior */}
            <path d="M 0 0 L 110 -25 L 110 -18 L 0 7 Z" fill="url(#frame3D)" stroke="#1e293b" strokeWidth="1" filter="url(#shadow3D)"/>
            
            {/* Borda superior brilhante */}
            <path d="M 0 0 L 110 -25 L 110 -23 L 0 2 Z" fill="#94a3b8" opacity="0.6"/>
            
            {/* Detalhe de acabamento */}
            <line x1="0" y1="3" x2="110" y2="-22" stroke="#cbd5e1" strokeWidth="0.5" opacity="0.8"/>

            {/* Compartimento da bateria - base */}
            <g transform="translate(25, -10)">
              <rect x="0" y="0" width="48" height="16" rx="3" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5"/>
              <rect x="2" y="2" width="44" height="12" rx="2" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
              
              {/* Indicador de bateria */}
              <rect x="5" y="4" width="38" height="8" rx="1.5" fill="#065f46" stroke="#10b981" strokeWidth="1"/>
              <rect x="7" y="5.5" width="14" height="5" rx="1" fill="url(#battery3D)" opacity="0.9"/>
              <rect x="22" y="5.5" width="14" height="5" rx="1" fill="url(#battery3D)" opacity="0.6"/>
              
              {/* Texto e LED */}
              <text x="8" y="23" fill="#10b981" fontSize="6" fontWeight="bold">BATTERY</text>
              <circle cx="40" cy="8" r="1.5" fill="#10b981" className="animate-pulse"/>
            </g>
            
            {/* Sensor biométrico - compartimento */}
            <g transform="translate(80, -16)">
              <rect x="0" y="0" width="24" height="20" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" filter="url(#shadow3D)"/>
              <rect x="2" y="2" width="20" height="16" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
              
              {/* Área do sensor */}
              <rect x="5" y="4" width="14" height="12" rx="2" fill="#064e3b" stroke="#10b981" strokeWidth="1.5"/>
              
              {/* Padrão de grade do sensor */}
              <g opacity="0.6">
                <line x1="7" y1="6" x2="17" y2="6" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="7" y1="8" x2="17" y2="8" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="7" y1="10" x2="17" y2="10" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="7" y1="12" x2="17" y2="12" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="7" y1="14" x2="17" y2="14" stroke="#10b981" strokeWidth="0.3"/>
                
                <line x1="9" y1="6" x2="9" y2="14" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="12" y1="6" x2="12" y2="14" stroke="#10b981" strokeWidth="0.3"/>
                <line x1="15" y1="6" x2="15" y2="14" stroke="#10b981" strokeWidth="0.3"/>
              </g>
              
              {/* LED indicador com brilho */}
              <circle cx="12" cy="10" r="3" fill="#10b981" className="animate-pulse" opacity="0.9" filter="url(#glow)"/>
              <circle cx="12" cy="10" r="2" fill="#34d399" className="animate-pulse"/>
              <circle cx="11" cy="9" r="1" fill="#d1fae5"/>
              
              {/* Label */}
              <text x="2" y="26" fill="#34d399" fontSize="5" fontWeight="bold">BIOMETRIC</text>
            </g>

            {/* Conector USB-C */}
            <g transform="translate(100, -8)">
              <rect x="0" y="0" width="8" height="4" rx="1" fill="#475569" stroke="#64748b" strokeWidth="0.5"/>
              <rect x="1" y="1" width="6" height="2" rx="0.5" fill="#1e293b"/>
            </g>
          </g>

          {/* HASTE ESQUERDA (perspectiva 3D melhorada) */}
          <g transform="translate(110, 180)">
            {/* Corpo principal - camada inferior */}
            <path d="M 0 0 L -110 -25 L -110 -12 L 0 13 Z" fill="url(#frameDark)" opacity="0.7"/>
            
            {/* Corpo principal - camada superior */}
            <path d="M 0 0 L -110 -25 L -110 -18 L 0 7 Z" fill="url(#frame3D)" stroke="#1e293b" strokeWidth="1" filter="url(#shadow3D)"/>
            
            {/* Borda superior brilhante */}
            <path d="M 0 0 L -110 -25 L -110 -23 L 0 2 Z" fill="#94a3b8" opacity="0.6"/>
            
            {/* Alto-falante embutido */}
            <g transform="translate(-60, -6)">
              <circle cx="0" cy="0" r="10" fill="#1f2937" stroke="#374151" strokeWidth="1.5"/>
              <circle cx="0" cy="0" r="7" fill="#4338ca" opacity="0.4"/>
              
              {/* Grade do alto-falante */}
              <g opacity="0.8">
                <circle cx="0" cy="0" r="5" fill="none" stroke="#6366f1" strokeWidth="0.5"/>
                <circle cx="0" cy="0" r="3" fill="none" stroke="#6366f1" strokeWidth="0.5"/>
                <line x1="-4" y1="0" x2="4" y2="0" stroke="#818cf8" strokeWidth="0.5"/>
                <line x1="0" y1="-4" x2="0" y2="4" stroke="#818cf8" strokeWidth="0.5"/>
              </g>
              
              <circle cx="0" cy="0" r="2" fill="#818cf8" opacity="0.6"/>
              <text x="-15" y="18" fill="#818cf8" fontSize="5" fontWeight="bold">SPEAKER</text>
            </g>

            {/* LEDs de status */}
            <g transform="translate(-30, 0)">
              <circle cx="0" cy="0" r="2" fill="#3b82f6" opacity="0.8" className="animate-pulse"/>
              <circle cx="0" cy="0" r="1" fill="#60a5fa" className="animate-pulse"/>
            </g>
          </g>

          {/* LENTE ESQUERDA (3D aprimorada) */}
          <g transform="translate(160, 200)">
            {/* Profundidade/espessura da lente */}
            <ellipse cx="5" cy="8" rx="80" ry="70" fill="#1e293b" opacity="0.5"/>
            <ellipse cx="3" cy="5" rx="80" ry="70" fill="#334155" opacity="0.3"/>
            
            {/* Armação externa */}
            <ellipse cx="0" cy="0" rx="82" ry="72" fill="url(#frame3D)" stroke="#1e293b" strokeWidth="2.5" filter="url(#shadow3D)"/>
            
            {/* Aro interno */}
            <ellipse cx="0" cy="0" rx="78" ry="68" fill="none" stroke="#475569" strokeWidth="1.5"/>
            
            {/* Lente com gradiente */}
            <ellipse cx="0" cy="0" rx="75" ry="65" fill="url(#lens3D)" stroke="#60a5fa" strokeWidth="2" opacity="0.9"/>
            
            {/* Reflexo realista */}
            <ellipse cx="-20" cy="-15" rx="40" ry="30" fill="url(#lensReflection)" opacity="0.7"/>
            <ellipse cx="-25" cy="-20" rx="20" ry="15" fill="#ffffff" opacity="0.5"/>
            
            {/* Display HUD embutido - painel */}
            <g transform="translate(-35, -5)">
              <rect x="0" y="0" width="60" height="28" rx="4" fill="#000000" opacity="0.7" stroke="#22d3ee" strokeWidth="1.5"/>
              <rect x="2" y="2" width="56" height="24" rx="3" fill="#0a0a0a" opacity="0.9"/>
              
              {/* Linhas HUD animadas */}
              <line x1="6" y1="8" x2="30" y2="8" stroke="#22d3ee" strokeWidth="2" opacity="0.9">
                <animate attributeName="x2" values="30;50;30" dur="2s" repeatCount="indefinite"/>
              </line>
              <line x1="6" y1="14" x2="45" y2="14" stroke="#06b6d4" strokeWidth="1.5" opacity="0.7"/>
              <line x1="6" y1="20" x2="35" y2="20" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6"/>
              
              {/* Indicadores */}
              <circle cx="50" cy="8" r="3" fill="#22d3ee" opacity="0.8"/>
              <circle cx="50" cy="14" r="2" fill="#06b6d4" opacity="0.6"/>
              
              <text x="5" y="35" fill="#22d3ee" fontSize="6" fontWeight="bold">HUD LEFT</text>
            </g>

            {/* Câmera embutida */}
            <g transform="translate(-55, -45)">
              <circle cx="0" cy="0" r="8" fill="#1f2937" stroke="#3b82f6" strokeWidth="1.5" filter="url(#shadow3D)"/>
              <circle cx="0" cy="0" r="5" fill="#1e40af" opacity="0.8"/>
              <circle cx="0" cy="0" r="3" fill="#1e3a8a"/>
              <circle cx="-1" cy="-1" r="1.5" fill="#60a5fa"/>
              <text x="-10" y="15" fill="#60a5fa" fontSize="5" fontWeight="bold">CAM 12MP</text>
            </g>

            {/* Sensor de luz ambiente */}
            <circle cx="60" cy="-50" r="3" fill="#fbbf24" opacity="0.7"/>
            <circle cx="60" cy="-50" r="1.5" fill="#fde047"/>
          </g>

          {/* PONTE COM COMPONENTES ELETRÔNICOS */}
          <g transform="translate(300, 200)">
            {/* Estrutura da ponte - 3D */}
            <path d="M -90 0 Q -50 -15 0 -12 Q 50 -15 90 0" fill="url(#frame3D)" stroke="#1e293b" strokeWidth="4" filter="url(#shadow3D)"/>
            <path d="M -90 0 Q -50 -15 0 -12 Q 50 -15 90 0" fill="none" stroke="#64748b" strokeWidth="3"/>
            <path d="M -88 -2 Q -50 -17 0 -14 Q 50 -17 88 -2" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.7"/>
            
            {/* Placa de circuito central - camadas */}
            <rect x="-38" y="-28" width="76" height="35" rx="4" fill="#000000" opacity="0.3" filter="url(#shadow3D)"/>
            <rect x="-35" y="-25" width="70" height="32" rx="4" fill="#0f172a" stroke="#1e293b" strokeWidth="2"/>
            <rect x="-33" y="-23" width="66" height="28" rx="3" fill="#1e293b" stroke="#10b981" strokeWidth="1"/>
            
            {/* Chip principal SmartVision X1 */}
            <g transform="translate(0, -10)">
              <rect x="-18" y="-8" width="36" height="20" rx="2" fill="url(#chip3D)" stroke="#7c3aed" strokeWidth="1.5" filter="url(#glow)"/>
              <rect x="-16" y="-6" width="32" height="16" rx="1.5" fill="#6d28d9" stroke="#a78bfa" strokeWidth="1"/>
              
              {/* Detalhes do chip */}
              <g opacity="0.8">
                <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#c4b5fd" strokeWidth="0.5"/>
                <line x1="-14" y1="0" x2="14" y2="0" stroke="#c4b5fd" strokeWidth="0.5"/>
                <line x1="-14" y1="4" x2="14" y2="4" stroke="#c4b5fd" strokeWidth="0.5"/>
                <line x1="-10" y1="-4" x2="-10" y2="8" stroke="#c4b5fd" strokeWidth="0.5"/>
                <line x1="0" y1="-4" x2="0" y2="8" stroke="#c4b5fd" strokeWidth="0.5"/>
                <line x1="10" y1="-4" x2="10" y2="8" stroke="#c4b5fd" strokeWidth="0.5"/>
              </g>
              
              <text x="-10" y="0" fill="#ddd6fe" fontSize="6" fontWeight="bold">X1</text>
              <text x="-24" y="25" fill="#a78bfa" fontSize="7" fontWeight="bold">SMARTVISION X1</text>
            </g>
            
            {/* Trilhas de circuito detalhadas */}
            <g stroke="#10b981" strokeWidth="1" fill="none" opacity="0.8">
              <path d="M -30 -8 L -35 -8 L -35 0"/>
              <path d="M 30 -8 L 35 -8 L 35 0"/>
              <path d="M -20 6 L -20 12 L -40 12"/>
              <path d="M 20 6 L 20 12 L 40 12"/>
              <line x1="-10" y1="6" x2="-10" y2="15" strokeWidth="0.8"/>
              <line x1="10" y1="6" x2="10" y2="15" strokeWidth="0.8"/>
            </g>
            
            {/* Pads de solda */}
            <circle cx="-35" cy="0" r="2" fill="#10b981"/>
            <circle cx="35" cy="0" r="2" fill="#10b981"/>
            <circle cx="-40" cy="12" r="2" fill="#10b981"/>
            <circle cx="40" cy="12" r="2" fill="#10b981"/>
            
            {/* Capacitores SMD */}
            <rect x="-28" y="10" width="4" height="3" rx="0.5" fill="#fbbf24" stroke="#f59e0b" strokeWidth="0.5"/>
            <rect x="24" y="10" width="4" height="3" rx="0.5" fill="#fbbf24" stroke="#f59e0b" strokeWidth="0.5"/>
            
            {/* Array de 4 microfones MEMS */}
            <g transform="translate(0, -35)">
              <circle cx="0" cy="0" r="9" fill="#1f2937" stroke="#f59e0b" strokeWidth="2" filter="url(#shadow3D)"/>
              <circle cx="0" cy="0" r="6" fill="#f59e0b" opacity="0.9"/>
              
              {/* Grade do microfone */}
              <g opacity="0.7">
                <circle cx="0" cy="0" r="4" fill="none" stroke="#fbbf24" strokeWidth="0.5"/>
                <line x1="-3" y1="-3" x2="3" y2="3" stroke="#fbbf24" strokeWidth="0.3"/>
                <line x1="-3" y1="3" x2="3" y2="-3" stroke="#fbbf24" strokeWidth="0.3"/>
              </g>
              
              <circle cx="-1" cy="-1" r="2" fill="#fde047"/>
              
              {/* Mini microfones ao redor */}
              <circle cx="-8" cy="0" r="1.5" fill="#f59e0b"/>
              <circle cx="8" cy="0" r="1.5" fill="#f59e0b"/>
              <circle cx="0" cy="8" r="1.5" fill="#f59e0b"/>
              
              <text x="-15" y="-14" fill="#fbbf24" fontSize="6" fontWeight="bold">MIC ARRAY</text>
            </g>
          </g>

          {/* LENTE DIREITA (3D aprimorada) */}
          <g transform="translate(440, 200)">
            {/* Profundidade/espessura da lente */}
            <ellipse cx="5" cy="8" rx="80" ry="70" fill="#1e293b" opacity="0.5"/>
            <ellipse cx="3" cy="5" rx="80" ry="70" fill="#334155" opacity="0.3"/>
            
            {/* Armação externa */}
            <ellipse cx="0" cy="0" rx="82" ry="72" fill="url(#frame3D)" stroke="#1e293b" strokeWidth="2.5" filter="url(#shadow3D)"/>
            
            {/* Aro interno */}
            <ellipse cx="0" cy="0" rx="78" ry="68" fill="none" stroke="#475569" strokeWidth="1.5"/>
            
            {/* Lente com gradiente */}
            <ellipse cx="0" cy="0" rx="75" ry="65" fill="url(#lens3D)" stroke="#60a5fa" strokeWidth="2" opacity="0.9"/>
            
            {/* Reflexo realista */}
            <ellipse cx="-20" cy="-15" rx="40" ry="30" fill="url(#lensReflection)" opacity="0.7"/>
            <ellipse cx="-25" cy="-20" rx="20" ry="15" fill="#ffffff" opacity="0.5"/>
            
            {/* Display HUD embutido - painel */}
            <g transform="translate(-25, -5)">
              <rect x="0" y="0" width="60" height="28" rx="4" fill="#000000" opacity="0.7" stroke="#06b6d4" strokeWidth="1.5"/>
              <rect x="2" y="2" width="56" height="24" rx="3" fill="#0a0a0a" opacity="0.9"/>
              
              {/* Linhas HUD */}
              <line x1="6" y1="8" x2="45" y2="8" stroke="#06b6d4" strokeWidth="2" opacity="0.9"/>
              <line x1="6" y1="14" x2="35" y2="14" stroke="#22d3ee" strokeWidth="1.5" opacity="0.7">
                <animate attributeName="x2" values="35;50;35" dur="2.5s" repeatCount="indefinite"/>
              </line>
              <line x1="6" y1="20" x2="40" y2="20" stroke="#06b6d4" strokeWidth="1.5" opacity="0.6"/>
              
              {/* Gráfico em tempo real */}
              <polyline points="48,10 49,8 50,12 51,7 52,11 53,9" stroke="#22d3ee" strokeWidth="1" fill="none" opacity="0.8"/>
              
              <text x="5" y="35" fill="#06b6d4" fontSize="6" fontWeight="bold">HUD RIGHT</text>
            </g>

            {/* Câmera embutida */}
            <g transform="translate(55, -45)">
              <circle cx="0" cy="0" r="8" fill="#1f2937" stroke="#3b82f6" strokeWidth="1.5" filter="url(#shadow3D)"/>
              <circle cx="0" cy="0" r="5" fill="#1e40af" opacity="0.8"/>
              <circle cx="0" cy="0" r="3" fill="#1e3a8a"/>
              <circle cx="-1" cy="-1" r="1.5" fill="#60a5fa"/>
              <text x="-10" y="15" fill="#60a5fa" fontSize="5" fontWeight="bold">CAM 12MP</text>
            </g>

            {/* Sensor de proximidade IR */}
            <g transform="translate(45, 50)">
              <rect x="0" y="0" width="14" height="10" rx="2" fill="#1f2937" stroke="#ec4899" strokeWidth="1.5"/>
              <circle cx="7" cy="5" r="3" fill="#ec4899" opacity="0.8" className="animate-pulse"/>
              <circle cx="7" cy="5" r="1.5" fill="#f9a8d4"/>
              <text x="-5" y="18" fill="#ec4899" fontSize="5" fontWeight="bold">PROXIMITY</text>
            </g>
          </g>

          {/* PLAQUETAS NASAIS 3D */}
          <g transform="translate(235, 205)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#cbd5e1" opacity="0.9" stroke="#94a3b8" strokeWidth="1"/>
            <ellipse cx="-1" cy="-2" rx="5" ry="9" fill="#e2e8f0" opacity="0.8"/>
          </g>
          <g transform="translate(365, 205)">
            <ellipse cx="0" cy="0" rx="7" ry="12" fill="#cbd5e1" opacity="0.9" stroke="#94a3b8" strokeWidth="1"/>
            <ellipse cx="-1" cy="-2" rx="5" ry="9" fill="#e2e8f0" opacity="0.8"/>
          </g>

          {/* LEDs de status nas laterais */}
          <circle cx="170" cy="260" r="2.5" fill="#3b82f6" opacity="0.8" className="animate-pulse" filter="url(#glow)"/>
          <circle cx="430" cy="260" r="2.5" fill="#3b82f6" opacity="0.8" className="animate-pulse" filter="url(#glow)"/>

          {/* Legendas de componentes */}
          <g transform="translate(15, 30)">
            <text fill="#22d3ee" fontSize="11" fontWeight="bold">Componentes Integrados:</text>
            
            <g transform="translate(0, 20)">
              <circle cx="0" cy="0" r="3.5" fill="#10b981" filter="url(#glow)"/>
              <text x="10" y="4" fill="#d1fae5" fontSize="9">Sensor Biométrico 508 DPI</text>
            </g>
            
            <g transform="translate(0, 38)">
              <circle cx="0" cy="0" r="3.5" fill="#f59e0b" filter="url(#glow)"/>
              <text x="10" y="4" fill="#fde68a" fontSize="9">Microfone MEMS 4-Array</text>
            </g>
            
            <g transform="translate(0, 56)">
              <circle cx="0" cy="0" r="3.5" fill="#3b82f6" filter="url(#glow)"/>
              <text x="10" y="4" fill="#bfdbfe" fontSize="9">Câmeras Duais 12MP</text>
            </g>
            
            <g transform="translate(0, 74)">
              <circle cx="0" cy="0" r="3.5" fill="#8b5cf6" filter="url(#glow)"/>
              <text x="10" y="4" fill="#ddd6fe" fontSize="9">Chip SmartVision X1</text>
            </g>
            
            <g transform="translate(0, 92)">
              <circle cx="0" cy="0" r="3.5" fill="#22d3ee" filter="url(#glow)"/>
              <text x="10" y="4" fill="#cffafe" fontSize="9">Display HUD AR 720p</text>
            </g>

            <g transform="translate(0, 110)">
              <circle cx="0" cy="0" r="3.5" fill="#ec4899" filter="url(#glow)"/>
              <text x="10" y="4" fill="#fbcfe8" fontSize="9">Sensor Proximidade IR</text>
            </g>

            <g transform="translate(0, 128)">
              <circle cx="0" cy="0" r="3.5" fill="#fbbf24" filter="url(#glow)"/>
              <text x="10" y="4" fill="#fef3c7" fontSize="9">Bateria Li-Po 500mAh</text>
            </g>

            <g transform="translate(0, 146)">
              <circle cx="0" cy="0" r="3.5" fill="#6366f1" filter="url(#glow)"/>
              <text x="10" y="4" fill="#c7d2fe" fontSize="9">Alto-falante Direcional</text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
