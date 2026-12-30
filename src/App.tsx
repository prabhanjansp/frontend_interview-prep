import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppShell from './components/layout/AppShell';

const App: React.FC = () => {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <AppShell />
    </Router>
  );
};

export default App;
