import React, { useState } from 'react'
import axios from 'axios'
function Create() {
    const [task, setTask]=useState("")
const handleAdd = async () => {
  try {
    const result = await axios.post('http://localhost:3001/add', { task });
    console.log(result.data);
  } catch (err) {
    console.error("Error adding task:", err);
  }
};

  return (
    <form className="create_form">
      <input type="text" placeholder="Enter a todo..." onChange={(e) => setTask(e.target.value)}/>
      <button type="button" onClick={handleAdd}>Add</button>
    </form>
  )
}

export default Create
