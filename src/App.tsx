import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppShell from './components/layout/AppShell';

const App: React.FC = () => {
  return (
    <Router>
      <AppShell />
    </Router>
  );
};

export default App;
