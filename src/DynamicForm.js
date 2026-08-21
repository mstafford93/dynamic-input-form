import React, { useState } from 'react';

const DynamicForm = () => {
  const [formInput, setFormInput] = useState("");
  const [charCount, setCharCount] = useState(0);

  const [submittedInput, setSubmittedInput] = useState("");

  const handleInputChange = (event) => {
    setFormInput(event.target.value)
    //console.log(event.target.value)

    let number = event.target.value.length
    setCharCount(number);
  };

  const handleReset = () => {
    setFormInput("")
    setCharCount(0)
  };

  const handleSubmit = () => {
    setSubmittedInput(formInput)

    if (charCount < 5) {
        return alert("Message too short")
    }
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
      <button onClick={handleSubmit}>Submit</button>
      <div>
        <h2>Current Input:</h2>
        <p>{formInput}</p>
        <p>Number of characters: {charCount}</p>
        <h2>Submitted input:</h2>
        <p>{submittedInput}</p>
      </div>
    </div>
  );
};

export default DynamicForm