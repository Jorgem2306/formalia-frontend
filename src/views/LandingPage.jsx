import React, { useState } from 'react';
import { Shield, BarChart3, Bot, Zap, ArrowRight, Sun, Moon, Cpu } from 'lucide-react';

const LandingPage = ({ onNavigate }) => {
  const [darkMode, setDarkMode] = useState(true);

  // Paleta de colores controlada directamente por React para asegurar el cambio instantáneo
  const theme = {
    bg: darkMode ? 'bg-slate-900' : 'bg-slate-50',
    card: darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200',
    text: darkMode ? 'text-slate-100' : 'text-slate-900',
    muted: darkMode ? 'text-slate-400' : 'text-slate-500',
    border: darkMode ? 'border-slate-800' : 'border-slate-200'
  };

  return (
    <div className={`min-h-screen antialiased font-sans transition-colors duration-300 ${theme.bg} ${theme.text}`}>
      
      {/* NAVBAR */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md border-b ${theme.border} ${darkMode ? 'bg-slate-900/80' : 'bg-white/80'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-xl">
              <Cpu className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight">
              Formal<span className="text-blue-500">IA</span>
            </span>
          </div>

          {/* Enlaces */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#que-es" className={`text-sm font-medium transition-colors ${theme.muted}`}>¿Qué es FormalIA?</a>
            <a href="#modulos" className={`text-sm font-medium transition-colors ${theme.muted}`}>Soluciones ERP</a>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-4">
            {/* Botón de Modo Claro / Oscuro */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${theme.card}`}
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-600" />}
            </button>

            <button 
              onClick={() => onNavigate('register')}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-500/10"
            >
              Registrarse
            </button>
          </div>

        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-500 mb-8 bg-blue-500/10">
          <Zap className="h-3.5 w-3.5" /> Sistema de Planificación Empresarial (ERP)
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight max-w-5xl mx-auto leading-none">
          Estructura, formaliza y escala tu negocio con{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
            FormalIA ERP
          </span>
        </h1>

        <p className={`mt-8 text-xl max-w-3xl mx-auto leading-relaxed ${theme.muted}`}>
          La plataforma integral diseñada para centralizar la administración, automatizar tus flujos operativos y sincronizar la comunicación de tu empresa en un solo entorno profesional de alta seguridad.
        </p>

        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => onNavigate('register')}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-all shadow-xl cursor-pointer group"
          >
            Comenzar 
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </header>

      {/* SECCIÓN ¿QUÉ ES? */}
      <section id="que-es" className={`py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t ${theme.border}`}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">¿Qué es FormalIA?</h2>
            <p className={`mt-6 text-lg leading-relaxed ${theme.muted}`}>
              <strong>FormalIA</strong> es un software ERP orientado a la gestión integral de recursos empresariales. Centraliza los datos fragmentados de tu negocio para transformarlos en procesos ordenados, eficientes y automatizados.
            </p>
          </div>
          
          <div className={`p-8 rounded-2xl border text-left ${theme.card}`}>
            <h3 className="text-lg font-bold mb-4">Beneficios Clave del ERP</h3>
            <ul className={`space-y-4 text-sm ${theme.muted}`}>
              <li className="flex gap-2">✔ <span><strong>Visibilidad 360°:</strong> Todo tu negocio unificado bajo una base central en tiempo real.</span></li>
              <li className="flex gap-2">✔ <span><strong>Procesos Ágiles:</strong> Reducción drástica de errores manuales en flujos de trabajo.</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECCIÓN SOLUCIONES */}
      <section id="modulos" className={`py-24 border-t ${theme.border} ${darkMode ? 'bg-slate-950/40' : 'bg-slate-100/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Módulos del Sistema ERP</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className={`p-8 rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 ${theme.card}`}>
              <Bot className="h-6 w-6 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold">Canales de Mensajería</h3>
              <p className={`text-sm mt-4 leading-relaxed ${theme.muted}`}>
                Integra y canaliza las interacciones con tus clientes externos de forma unificada a través de conexiones de webhooks iniciales automatizados.
              </p>
            </div>

            <div className={`p-8 rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 ${theme.card}`}>
              <BarChart3 className="h-6 w-6 text-emerald-500 mb-4" />
              <h3 className="text-xl font-bold">Recursos y Auditoría</h3>
              <p className={`text-sm mt-4 leading-relaxed ${theme.muted}`}>
                Supervisa el rendimiento logístico, estados de inventarios y flujos financieros con indexación optimizada de datos en BD local.
              </p>
            </div>

            <div className={`p-8 rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-2 ${theme.card}`}>
              <Shield className="h-6 w-6 text-purple-500 mb-4" />
              <h3 className="text-xl font-bold">Security Corporativa</h3>
              <p className={`text-sm mt-4 leading-relaxed ${theme.muted}`}>
                Información protegida bajo esquemas Pydantic rigurosos de entrada y salida, con contraseñas seguras no reversibles.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;