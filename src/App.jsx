// src/App.jsx
import React, { useState } from 'react';
import LandingPage from './views/LandingPage.jsx';
import Register from './views/Register.jsx';
import OnboardingChannel from './views/OnboardingChannel.jsx';

function App() {
  // 'landing' -> 'register' -> 'onboarding'
  const [screen, setScreen] = useState('landing');

  return (
    <>
      {screen === 'landing' && (
        <LandingPage onNavigate={(target) => setScreen(target)} />
      )}

      {screen === 'register' && (
        <Register onRegisterSuccess={() => setScreen('onboarding')} />
      )}

      {screen === 'onboarding' && (
        <OnboardingChannel />
      )}
    </>
  );
}

export default App;