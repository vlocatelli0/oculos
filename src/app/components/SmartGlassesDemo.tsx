import { useState, useEffect } from 'react';
import { 
  Fingerprint, 
  Mic, 
  Battery, 
  Cpu, 
  Eye,
  Clock,
  Thermometer,
  Wifi,
  Volume2,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SmartGlasses3DView } from './SmartGlasses3DView';

interface SystemInfo {
  chipModel: string;
  processor: string;
  memory: string;
  storage: string;
}

export function SmartGlassesDemo() {
  const [isScanning, setIsScanning] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(87);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [temperature, setTemperature] = useState(22);
  const [voiceCommand, setVoiceCommand] = useState('');
  const [notifications, setNotifications] = useState<string[]>([]);

  const systemInfo: SystemInfo = {
    chipModel: 'SmartVision X1',
    processor: 'Quad-Core 2.8GHz',
    memory: '8GB RAM',
    storage: '128GB'
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBiometricScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setIsAuthenticated(true);
      setNotifications(prev => [...prev, 'Autenticação biométrica bem-sucedida']);
      setTimeout(() => {
        setNotifications(prev => prev.slice(1));
      }, 3000);
    }, 2500);
  };

  const handleVoiceActivation = () => {
    setIsListening(true);
    setVoiceCommand('Ouvindo...');
    
    setTimeout(() => {
      const commands = [
        'Mostrar notificações',
        'Abrir navegação',
        'Tirar foto',
        'Verificar mensagens',
        'Mostrar agenda'
      ];
      const randomCommand = commands[Math.floor(Math.random() * commands.length)];
      setVoiceCommand(randomCommand);
      setNotifications(prev => [...prev, `Comando: ${randomCommand}`]);
      
      setTimeout(() => {
        setIsListening(false);
        setVoiceCommand('');
        setNotifications(prev => prev.slice(1));
      }, 3000);
    }, 2000);
  };

  const getBatteryColor = () => {
    if (batteryLevel > 60) return 'text-green-400';
    if (batteryLevel > 30) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            SmartGlasses Pro
          </h1>
          <p className="text-xl text-blue-200">
            Óculos Inteligentes com Tecnologia Biométrica e Comando de Voz
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Visualização dos Óculos */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Visualização do Dispositivo</h2>
              
              {/* Representação dos Óculos */}
              <div className="relative flex items-center justify-center py-12">
                <svg width="500" height="250" viewBox="0 0 500 250" className="drop-shadow-2xl">
                  <defs>
                    {/* Gradientes para lentes realistas */}
                    <linearGradient id="lensGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#1e40af" stopOpacity="0.5" />
                    </linearGradient>
                    
                    {/* Gradiente para reflexo */}
                    <radialGradient id="reflectionGradient" cx="30%" cy="30%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                    
                    {/* Gradiente para armação metálica */}
                    <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#475569" />
                      <stop offset="50%" stopColor="#64748b" />
                      <stop offset="100%" stopColor="#475569" />
                    </linearGradient>

                    {/* Gradiente para hastes */}
                    <linearGradient id="templeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="50%" stopColor="#334155" />
                      <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>

                    {/* Sombra suave */}
                    <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                      <feOffset dx="0" dy="4" result="offsetblur"/>
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="0.3"/>
                      </feComponentTransfer>
                      <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>

                    {/* Brilho nas lentes */}
                    <filter id="glassShine">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
                      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                    </filter>
                  </defs>

                  {/* Sombras das lentes */}
                  <ellipse cx="125" cy="125" rx="75" ry="65" fill="#000000" opacity="0.15" filter="url(#softShadow)"/>
                  <ellipse cx="375" cy="125" rx="75" ry="65" fill="#000000" opacity="0.15" filter="url(#softShadow)"/>

                  {/* LENTE ESQUERDA */}
                  {/* Armação externa */}
                  <ellipse cx="125" cy="120" rx="78" ry="68" fill="url(#frameGradient)" stroke="#1e293b" strokeWidth="2"/>
                  
                  {/* Lente com gradiente */}
                  <ellipse cx="125" cy="120" rx="72" ry="62" fill="url(#lensGradient)" stroke="#60a5fa" strokeWidth="1.5" opacity="0.9" filter="url(#glassShine)"/>
                  
                  {/* Reflexo na lente esquerda */}
                  <ellipse cx="110" cy="105" rx="35" ry="25" fill="url(#reflectionGradient)" opacity="0.7"/>
                  
                  {/* Detalhe de HUD na lente esquerda */}
                  <rect x="90" y="140" width="3" height="20" fill="#3b82f6" opacity="0.6" rx="1.5"/>
                  <rect x="95" y="135" width="3" height="25" fill="#60a5fa" opacity="0.6" rx="1.5"/>
                  <rect x="100" y="130" width="3" height="30" fill="#3b82f6" opacity="0.6" rx="1.5"/>

                  {/* LENTE DIREITA */}
                  {/* Armação externa */}
                  <ellipse cx="375" cy="120" rx="78" ry="68" fill="url(#frameGradient)" stroke="#1e293b" strokeWidth="2"/>
                  
                  {/* Lente com gradiente */}
                  <ellipse cx="375" cy="120" rx="72" ry="62" fill="url(#lensGradient)" stroke="#60a5fa" strokeWidth="1.5" opacity="0.9" filter="url(#glassShine)"/>
                  
                  {/* Reflexo na lente direita */}
                  <ellipse cx="360" cy="105" rx="35" ry="25" fill="url(#reflectionGradient)" opacity="0.7"/>
                  
                  {/* Display HUD na lente direita */}
                  <rect x="340" y="100" width="50" height="2" fill="#22d3ee" opacity="0.8" rx="1"/>
                  <rect x="340" y="105" width="40" height="2" fill="#22d3ee" opacity="0.6" rx="1"/>
                  <rect x="340" y="110" width="45" height="2" fill="#22d3ee" opacity="0.7" rx="1"/>
                  <circle cx="395" cy="105" r="2" fill="#22d3ee" opacity="0.8"/>

                  {/* PONTE NASAL */}
                  <path 
                    d="M 197 120 Q 220 110 250 115 Q 280 110 303 120" 
                    fill="none"
                    stroke="url(#frameGradient)" 
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  
                  {/* Detalhes da ponte */}
                  <path 
                    d="M 197 120 Q 220 110 250 115 Q 280 110 303 120" 
                    fill="none"
                    stroke="#1e293b" 
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Microfone na ponte (mais detalhado) */}
                  <circle cx="250" cy="113" r="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5"/>
                  <circle cx="250" cy="113" r="3" fill="#f59e0b" opacity="0.8"/>
                  <circle cx="248" cy="111" r="1" fill="#fbbf24" opacity="0.9"/>

                  {/* HASTE ESQUERDA */}
                  <g filter="url(#softShadow)">
                    <path 
                      d="M 47 120 L 42 118 L 20 115" 
                      fill="none"
                      stroke="url(#templeGradient)" 
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Detalhe metálico */}
                    <path 
                      d="M 47 120 L 42 118 L 20 115" 
                      fill="none"
                      stroke="#475569" 
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Brilho na haste */}
                    <path 
                      d="M 47 118 L 30 116" 
                      fill="none"
                      stroke="#64748b" 
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </g>

                  {/* HASTE DIREITA com sensor biométrico */}
                  <g filter="url(#softShadow)">
                    <path 
                      d="M 453 120 L 458 118 L 480 115" 
                      fill="none"
                      stroke="url(#templeGradient)" 
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Detalhe metálico */}
                    <path 
                      d="M 453 120 L 458 118 L 480 115" 
                      fill="none"
                      stroke="#475569" 
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Brilho na haste */}
                    <path 
                      d="M 453 118 L 470 116" 
                      fill="none"
                      stroke="#64748b" 
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </g>

                  {/* SENSOR BIOMÉTRICO (mais realista) */}
                  {/* Base do sensor */}
                  <rect x="462" y="112" width="18" height="12" rx="3" fill="#1e293b" stroke="#334155" strokeWidth="1"/>
                  
                  {/* Área do sensor */}
                  <rect x="465" y="115" width="12" height="6" rx="2" fill="#065f46" stroke="#10b981" strokeWidth="1"/>
                  
                  {/* Indicador LED */}
                  <circle cx="471" cy="118" r="2.5" fill="#10b981" className="animate-pulse" opacity="0.9"/>
                  <circle cx="471" cy="118" r="1.5" fill="#34d399" className="animate-pulse"/>
                  
                  {/* Brilho no LED */}
                  <circle cx="470.5" cy="117.5" r="0.8" fill="#d1fae5"/>

                  {/* PLAQUETAS NASAIS */}
                  <ellipse cx="200" cy="125" rx="6" ry="10" fill="#e2e8f0" opacity="0.8" stroke="#cbd5e1" strokeWidth="1"/>
                  <ellipse cx="300" cy="125" rx="6" ry="10" fill="#e2e8f0" opacity="0.8" stroke="#cbd5e1" strokeWidth="1"/>

                  {/* Mini LEDs indicadores de status */}
                  <circle cx="155" cy="180" r="2" fill="#3b82f6" opacity="0.8" className="animate-pulse"/>
                  <circle cx="345" cy="180" r="2" fill="#3b82f6" opacity="0.8" className="animate-pulse"/>
                </svg>

                {/* Indicadores com posicionamento atualizado */}
                <div className="absolute top-4 right-8 bg-green-500/20 backdrop-blur-sm border border-green-500 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Fingerprint className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-green-300 font-semibold">Sensor Biométrico</span>
                </div>

                <div className="absolute top-16 right-8 bg-amber-500/20 backdrop-blur-sm border border-amber-500 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Mic className="w-4 h-4 text-amber-400" />
                  <span className="text-xs text-amber-300 font-semibold">Microfone Ativo</span>
                </div>

                <div className="absolute top-28 right-8 bg-blue-500/20 backdrop-blur-sm border border-blue-500 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Eye className="w-4 h-4 text-blue-400" />
                  <span className="text-xs text-blue-300 font-semibold">Display AR</span>
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-purple-500/20 backdrop-blur-sm border border-purple-500 rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span className="text-xs text-purple-300 font-semibold">SmartVision X1</span>
                </div>
              </div>

              {/* Informações do Chip/Sistema */}
              <div className="mt-8 bg-slate-950/50 rounded-xl p-6 border border-blue-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <Cpu className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Sistema & Processador</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Modelo do Chip</p>
                    <p className="text-white font-semibold">{systemInfo.chipModel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Processador</p>
                    <p className="text-white font-semibold">{systemInfo.processor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Memória RAM</p>
                    <p className="text-white font-semibold">{systemInfo.memory}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Armazenamento</p>
                    <p className="text-white font-semibold">{systemInfo.storage}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Painel de Controle e HUD */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Display HUD */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Display HUD</h2>
              
              <div className="bg-black/40 rounded-xl p-6 border border-cyan-500/30 min-h-[300px] relative overflow-hidden">
                {/* Grid de fundo estilo HUD */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}></div>

                {/* Status Bar */}
                <div className="relative flex justify-between items-center mb-6 pb-4 border-b border-cyan-500/30">
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-cyan-400" />
                    <span className="text-cyan-300 font-mono">
                      {currentTime.toLocaleTimeString('pt-BR')}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Wifi className="w-5 h-5 text-green-400" />
                    <div className="flex items-center gap-2">
                      <Battery className={`w-5 h-5 ${getBatteryColor()}`} />
                      <span className={`text-sm font-mono ${getBatteryColor()}`}>
                        {batteryLevel}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Área de Informações */}
                <div className="relative space-y-4">
                  <div className="flex items-center gap-3 bg-slate-900/50 rounded-lg p-4">
                    <Thermometer className="w-5 h-5 text-orange-400" />
                    <div>
                      <p className="text-xs text-slate-400">Temperatura</p>
                      <p className="text-white font-semibold">{temperature}°C</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-900/50 rounded-lg p-4">
                    <Fingerprint className="w-5 h-5 text-green-400" />
                    <div className="flex-1">
                      <p className="text-xs text-slate-400">Status Biométrico</p>
                      <p className={`font-semibold ${isAuthenticated ? 'text-green-400' : 'text-slate-400'}`}>
                        {isAuthenticated ? 'Autenticado' : 'Aguardando autenticação'}
                      </p>
                    </div>
                    {isAuthenticated && <CheckCircle2 className="w-5 h-5 text-green-400" />}
                  </div>

                  {voiceCommand && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 bg-blue-500/20 rounded-lg p-4 border border-blue-500/50"
                    >
                      <Volume2 className="w-5 h-5 text-blue-400 animate-pulse" />
                      <div>
                        <p className="text-xs text-blue-300">Comando de Voz</p>
                        <p className="text-white font-semibold">{voiceCommand}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Notificações */}
                  <AnimatePresence>
                    {notifications.map((notification, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-cyan-500/20 border border-cyan-500/50 rounded-lg p-3"
                      >
                        <p className="text-cyan-200 text-sm">{notification}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Controles */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-blue-500/30 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Controles</h2>
              
              <div className="space-y-4">
                {/* Botão Biométrico */}
                <button
                  onClick={handleBiometricScan}
                  disabled={isScanning || isAuthenticated}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl p-4 flex items-center justify-center gap-3 transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
                >
                  <Fingerprint className={`w-6 h-6 ${isScanning ? 'animate-pulse' : ''}`} />
                  <span className="font-semibold">
                    {isScanning ? 'Escaneando...' : isAuthenticated ? 'Autenticado' : 'Iniciar Scan Biométrico'}
                  </span>
                </button>

                {/* Botão de Voz */}
                <button
                  onClick={handleVoiceActivation}
                  disabled={isListening}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-600 disabled:to-slate-700 text-white rounded-xl p-4 flex items-center justify-center gap-3 transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
                >
                  <Mic className={`w-6 h-6 ${isListening ? 'animate-pulse' : ''}`} />
                  <span className="font-semibold">
                    {isListening ? 'Ouvindo...' : 'Ativar Comando de Voz'}
                  </span>
                </button>

                {/* Informação da Bateria */}
                <div className="bg-slate-950/50 rounded-xl p-4 border border-blue-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Battery className={`w-5 h-5 ${getBatteryColor()}`} />
                      <span className="text-white font-semibold">Bateria</span>
                    </div>
                    <span className={`font-mono font-semibold ${getBatteryColor()}`}>
                      {batteryLevel}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div 
                      className={`h-full ${batteryLevel > 60 ? 'bg-green-400' : batteryLevel > 30 ? 'bg-yellow-400' : 'bg-red-400'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${batteryLevel}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    Duração estimada: {Math.floor(batteryLevel / 10)} horas
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visualização 3D - Componentes Internos */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-blue-500/30 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Visualização 3D - Componentes Internos</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Vista 3D Isométrica */}
            <SmartGlasses3DView />
            
            {/* Vista Explodida - Componentes Separados */}
            <div className="bg-black/40 rounded-2xl p-8 border border-cyan-500/30">
              <h3 className="text-xl font-bold text-white mb-4">Vista Explodida - Camadas</h3>
              <div className="space-y-6">
                {/* Camada 1: Armação */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-800 rounded-lg flex items-center justify-center border-2 border-slate-500">
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <rect x="5" y="15" width="30" height="10" rx="3" fill="#64748b" stroke="#475569" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">1. Armação Metálica</h4>
                    <p className="text-xs text-slate-400">Liga de titânio com revestimento anti-reflexo</p>
                  </div>
                </div>

                {/* Camada 2: Lentes com Display */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-blue-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-900 rounded-lg flex items-center justify-center border-2 border-blue-500">
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <ellipse cx="20" cy="20" rx="15" ry="12" fill="#3b82f6" opacity="0.5" stroke="#60a5fa" strokeWidth="1.5"/>
                      <line x1="10" y1="18" x2="18" y2="18" stroke="#22d3ee" strokeWidth="1"/>
                      <line x1="10" y1="22" x2="15" y2="22" stroke="#22d3ee" strokeWidth="1" opacity="0.7"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">2. Lentes AR + Display HUD</h4>
                    <p className="text-xs text-slate-400">Projeção holográfica 720p em cada lente</p>
                  </div>
                </div>

                {/* Camada 3: Placa de Circuito */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-green-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-900 rounded-lg flex items-center justify-center border-2 border-green-500">
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <rect x="10" y="10" width="20" height="20" rx="2" fill="#065f46" stroke="#10b981" strokeWidth="1"/>
                      <circle cx="15" cy="15" r="2" fill="#10b981"/>
                      <circle cx="25" cy="15" r="2" fill="#10b981"/>
                      <circle cx="20" cy="25" r="2" fill="#10b981"/>
                      <line x1="15" y1="15" x2="20" y2="25" stroke="#10b981" strokeWidth="0.5"/>
                      <line x1="25" y1="15" x2="20" y2="25" stroke="#10b981" strokeWidth="0.5"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">3. PCB Principal</h4>
                    <p className="text-xs text-slate-400">Circuito integrado com conectividade 5G/WiFi 6</p>
                  </div>
                </div>

                {/* Camada 4: Processador */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-purple-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-900 rounded-lg flex items-center justify-center border-2 border-purple-500">
                    <Cpu className="w-8 h-8 text-purple-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">4. Chip SmartVision X1</h4>
                    <p className="text-xs text-slate-400">Quad-Core 2.8GHz + Neural Engine AI</p>
                  </div>
                </div>

                {/* Camada 5: Bateria */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-yellow-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-orange-900 rounded-lg flex items-center justify-center border-2 border-yellow-500">
                    <Battery className="w-8 h-8 text-yellow-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">5. Bateria Li-Po</h4>
                    <p className="text-xs text-slate-400">500mAh - Carregamento rápido 30min</p>
                  </div>
                </div>

                {/* Camada 6: Sensores */}
                <div className="flex items-center gap-4 bg-slate-900/50 rounded-lg p-4 border border-pink-700">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-rose-900 rounded-lg flex items-center justify-center border-2 border-pink-500">
                    <Fingerprint className="w-8 h-8 text-pink-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-bold mb-1">6. Array de Sensores</h4>
                    <p className="text-xs text-slate-400">Biométrico, Proximidade, Giroscópio, Acelerômetro</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specs detalhadas */}
          <div className="bg-gradient-to-r from-slate-950/80 to-blue-950/80 rounded-2xl p-6 border border-cyan-500/30">
            <h3 className="text-xl font-bold text-white mb-4">Lista Completa de Componentes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <p className="text-cyan-400 font-semibold text-sm">Processamento</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Chip SmartVision X1 Quad-Core 2.8GHz</li>
                  <li>• Neural Engine de 16 núcleos</li>
                  <li>• GPU Mali-G78 MP14</li>
                  <li>• 8GB LPDDR5 RAM</li>
                  <li>• 128GB UFS 3.1 Storage</li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-green-400 font-semibold text-sm">Sensores</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Sensor biométrico 508 DPI</li>
                  <li>• Giroscópio 6 eixos</li>
                  <li>• Acelerômetro 3 eixos</li>
                  <li>• Magnetômetro digital</li>
                  <li>• Sensor de proximidade IR</li>
                  <li>• Sensor de luz ambiente</li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-blue-400 font-semibold text-sm">Display & Câmeras</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• 2x Micro-OLED 720p HUD</li>
                  <li>• 2x Câmeras 12MP f/2.0</li>
                  <li>• Gravação de vídeo 1080p/60fps</li>
                  <li>• Campo de visão 40°</li>
                  <li>• Brilho: 4000 nits</li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-amber-400 font-semibold text-sm">Áudio</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• 4x Microfones MEMS</li>
                  <li>• Cancelamento de ruído adaptativo</li>
                  <li>• 2x Alto-falantes direcionais</li>
                  <li>• Áudio espacial 3D</li>
                  <li>• Codec aptX HD</li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-yellow-400 font-semibold text-sm">Conectividade</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• 5G Sub-6GHz</li>
                  <li>• WiFi 6E (802.11ax)</li>
                  <li>• Bluetooth 5.3 LE</li>
                  <li>• NFC</li>
                  <li>• USB-C 3.2</li>
                </ul>
              </div>

              <div className="space-y-2">
                <p className="text-purple-400 font-semibold text-sm">Energia</p>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Bateria Li-Po 500mAh</li>
                  <li>• 12h uso contínuo</li>
                  <li>• 48h standby</li>
                  <li>• Carga rápida 30min (0-80%)</li>
                  <li>• Carregamento sem fio Qi</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Especificações Técnicas */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 border border-blue-500/30 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Recursos Principais</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-950/50 rounded-xl p-6 border border-green-500/20">
              <Fingerprint className="w-8 h-8 text-green-400 mb-3" />
              <h3 className="text-white font-bold mb-2">Sensor Biométrico</h3>
              <p className="text-sm text-slate-300">
                Scanner de impressão digital de alta precisão integrado na armação com autenticação em menos de 1 segundo
              </p>
            </div>

            <div className="bg-slate-950/50 rounded-xl p-6 border border-amber-500/20">
              <Mic className="w-8 h-8 text-amber-400 mb-3" />
              <h3 className="text-white font-bold mb-2">Microfone Premium</h3>
              <p className="text-sm text-slate-300">
                Cancelamento de ruído ativo e captação de voz com alcance de 5 metros para comandos precisos
              </p>
            </div>

            <div className="bg-slate-950/50 rounded-xl p-6 border border-blue-500/20">
              <Battery className="w-8 h-8 text-blue-400 mb-3" />
              <h3 className="text-white font-bold mb-2">Bateria Duradoura</h3>
              <p className="text-sm text-slate-300">
                Bateria de lítio de 500mAh com até 12 horas de uso contínuo e carregamento rápido
              </p>
            </div>

            <div className="bg-slate-950/50 rounded-xl p-6 border border-purple-500/20">
              <Cpu className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="text-white font-bold mb-2">Chip Inteligente</h3>
              <p className="text-sm text-slate-300">
                Processador SmartVision X1 com IA integrada para processamento em tempo real
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
