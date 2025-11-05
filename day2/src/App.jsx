import React from 'react';
import Greeting from './Greeting'; // Import the Child Component

function App() {
  return (
    <div>
      <h1>Welcome to my App!</h1>
      <Greeting name="vignesh" age={30} /> {/* Passing props to Greeting component */}
      <Greeting name="vishal" age={25} />
    </div>
  );
}

export default App;