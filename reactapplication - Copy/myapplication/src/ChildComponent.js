// ChildComponent.js
import React from 'react';

function ChildComponent(props) { // Using props to access the passed data
  return (
    <div>
      <h2>Employee Details:</h2>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
}

export default ChildComponent;
