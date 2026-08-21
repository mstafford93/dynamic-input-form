import React, { useState } from 'react';

const DynamicForm = () => {
  const [formInput, setFormInput] = useState("");

  const handleInputChange = (event) => {
    setFormInput(event.target.value)
    //console.log(event.target.value)
  };

  const handleReset = () => {
    setFormInput("")
  };

  return (
    <div>
      <h1>Dynamic Form</h1>
      <input
        type="text"
        value= {formInput}
        onChange={handleInputChange}
        placeholder="Type something..."
      />
      <button onClick={handleReset}>Reset</button>
      <div>
        <h2>Current Input:</h2>
        <p>{formInput}</p>
      </div>
    </div>
  );
};

export default DynamicForm