import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom'; 
import './App.css';
import RoutesComponent from './RoutesComponent';

function App() {
  return (
    <Router>
      <div className="App">
        <RoutesComponent />
      </div>
    </Router>
  );
}

export default App;
