import React from 'react';
import { DisplayEmployeeInfo } from './DisplayEmployeeInfo'; // No circular import
import './App.css'; // Assuming this file exists

function App() {
  console.log("App component is rendering"); // Debugging statement to ensure App is rendering
  return (
    <div className="App">
      <h1>Welcome to the App</h1>
      <DisplayEmployeeInfo />
    </div>
  );
}

export default App;
