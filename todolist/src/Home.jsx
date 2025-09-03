import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Create from './Create';

function Home() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/get')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className='home'>
      <h2>ToDo List</h2>
      <Create />
      {
        todos.length === 0 ? (
          <div><h2>No Record</h2></div>
        ) : (
          todos.map(todo => (
            <div key={todo._id}>
              {todo.task}
            </div>
          ))
        )
      }
    </div>
  );
}

export default Home;
