// ParentComponent.js
import React from 'react';
import ChildComponent from './ChildComponent';  // Importing the child component

function ParentComponent() {
    
  return (
    <div>
      <h1>This is the Parent Component</h1>
      <ChildComponent name="John Doe" age={25} location="New York" /> 
      {/* Passing props to ChildComponent */}
    </div>
  );
}

export default ParentComponent;
