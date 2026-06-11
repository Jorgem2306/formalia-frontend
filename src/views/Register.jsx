import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import GoogleAuthButton from '../components/GoogleAuthButton';

const Register = ({ onRegisterSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegisterSuccess();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-slate-100">
      <div className="w-full max-w-md border rounded-2xl p-8 shadow-xl bg-slate-800 border-slate-700">
        
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-blue-500/10 text-blue-500 rounded-xl mb-3">
            <Shield className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-black text-white">Registrar Empresa</h2>
          <p className="text-sm mt-1 text-slate-400">Configura las credenciales de tu FormalIA ERP</p>
        </div>

        <GoogleAuthButton />

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700" />
          </div>
          <span className="relative px-3 text-xs uppercase tracking-wider bg-slate-800 text-slate-400">
            o correo corporativo
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide mb-2 text-slate-400">Correo Electrónico</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 border bg-slate-900 border-slate-700 text-white transition-colors"
                placeholder="gerencia@empresa.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide mb-2 text-slate-400">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3 rounded-xl text-sm focus:outline-none focus:border-blue-500 border bg-slate-900 border-slate-700 text-white transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-blue-500/10 cursor-pointer mt-2"
          >
            Crear Cuenta ERP
          </button>
        </form>

      </div>
    </div>
  );
};

export default Register;