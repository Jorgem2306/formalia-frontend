import React from 'react';

const GoogleAuthButton = () => {
  const handleGoogleLogin = () => {
    const apiURL = import.meta.env.VITE_API_URL;
    console.log("Redireccionando al flujo de Google OAuth en:", `${apiURL}/auth/google`);
    alert("Simulando la apertura de la ventana flotante de Google Accounts...");
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 text-slate-700 font-medium py-2 px-4 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-sm cursor-pointer"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24">
        <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.416 1.872 15.606 1 12.24 1 5.92 1 1 5.92 1 12s4.92 11 11.24 11c6.59 0 10.97-4.63 10.97-11.1 0-.745-.08-1.32-.175-1.615H12.24z"/>
      </svg>
      Registrarse con Google
    </button>
  );
};

export default GoogleAuthButton;