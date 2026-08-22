import React, { useState } from 'react';

const DynamicForm = () => {
  const [formInput, setFormInput] = useState("");
  const [charCount, setCharCount] = useState(0);

  const [listItem, setListItem] = useState([]);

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
    if (charCount < 5) {
        return alert("Message too short")
    }

    setListItem([...listItem, formInput])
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
        <ul>
          {listItem.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default DynamicForm