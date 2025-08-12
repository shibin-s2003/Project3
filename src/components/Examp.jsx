import React, { useState, useEffect } from 'react';

export default function Todo() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, task]);
    setTask('');
  };
  function removeTask(id){
    setTasks((t)=>t.filter((x)=>x.id !== id))
  }

  return (
    <div>
      <h2>My To-Do List</h2>
      <input type="text" placeholder="Enter task" value={task} onChange={(e) => setTask(e.target.value)}/>
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
      <button onClick={()=>removeTask(task.id)}>Remove Task</button>
    </div>
  );
}