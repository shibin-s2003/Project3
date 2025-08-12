import React, { useState } from 'react'

export default function Todo() {
    const [task, setTask]=useState('');
    const [tasks, setTasks]=useState([]);
    const addTask=()=>{
        if (task.trim() === '') return;
        setTasks([...tasks, task]);
        setTask('');
    }
    
  return (
    <div>
      <h2>My To-Do List</h2>

  <input id="taskInput" type="text" placeholder="Enter task"/>
  <button onclick="addTask()">Add</button>
  <ul id="taskList"></ul>
   
    </div>
  )
}
