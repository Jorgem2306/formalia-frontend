import React, { useState } from 'react';
import { Copy, Check, MessageSquare, ShieldAlert } from 'lucide-react';

const OnboardingChannel = () => {
  const [webhookUrl] = useState('https://api.formalia.ai/v1/webhooks/wh_live_98374923');
  const [secretToken] = useState('formalia_sec_6f839210aBcD92eF');
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-900 text-slate-100">
      <div className="w-full max-w-2xl border rounded-2xl p-8 shadow-xl bg-slate-800 border-slate-700">
        
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-blue-500/10 text-blue-500 rounded-xl mb-3">
            <MessageSquare className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-black text-white">Asistente de Sincronización</h2>
          <p className="text-sm text-slate-400 mt-1">Conecta FormalIA con tus proveedores de mensajería externa</p>
        </div>

        <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 rounded-r-xl text-left mb-6">
          <div className="flex gap-2.5">
            <ShieldAlert className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed text-amber-400">
              <strong>Token de sincronización inicial:</strong> Resguarda estas credenciales de forma segura. El sistema las utiliza para firmar y validar datos entrantes protegiendo el ERP.
            </p>
          </div>
        </div>

        <div className="space-y-5 text-left">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide mb-2 text-slate-400">Paso 1: URL del Webhook Generado</label>
            <div className="flex border rounded-xl overflow-hidden focus-within:border-blue-500 transition-colors bg-slate-900 border-slate-700">
              <input type="text" readOnly value={webhookUrl} className="flex-grow px-4 py-3 bg-transparent text-sm focus:outline-none font-mono text-white" />
              <button 
                onClick={() => copyToClipboard(webhookUrl, 'webhook')} 
                className="px-4 border-l transition-colors cursor-pointer flex items-center justify-center min-w-[100px] bg-slate-800 border-slate-700 text-slate-300"
              >
                {copiedField === 'webhook' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide mb-2 text-slate-400">Paso 2: Token Secreto de Validación</label>
            <div className="flex border rounded-xl overflow-hidden focus-within:border-blue-500 transition-colors bg-slate-900 border-slate-700">
              <input type="text" readOnly value={secretToken} className="flex-grow px-4 py-3 bg-transparent text-sm focus:outline-none font-mono text-white" />
              <button 
                onClick={() => copyToClipboard(secretToken, 'token')} 
                className="px-4 border-l transition-colors cursor-pointer flex items-center justify-center min-w-[100px] bg-slate-800 border-slate-700 text-slate-300"
              >
                {copiedField === 'token' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        <button 
          onClick={() => alert("¡Sincronización de canal completada!")}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-blue-500/10 cursor-pointer mt-8"
        >
          Confirmar Enlace Operativo
        </button>

      </div>
    </div>
  );
};

export default OnboardingChannel;