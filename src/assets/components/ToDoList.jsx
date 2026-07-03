import React, { useState } from "react";

const ToDoList = () => {
  const [tasks, setTask] = useState([]);
  const [newTasks, setNewTask] = useState("");

  const handleChange = (e) => {
    setNewTask(e.target.value);
    // setNewTask("");
  };
  const addTask = () => {
    if (newTasks.trim()) {
      setTask([...tasks, newTasks]);
      setNewTask("");
    }
  };
  const deleteTask = (index) => {
    setTask(tasks.filter((_, i) => i !== index));
  };
  return (
    <div className="list">
      <div className="list_content">
        <h1>to do list</h1>
        <input
          type="text"
          placeholder="enter your tasks...."
          value={newTasks}
          onChange={handleChange}
        />
        <button onClick={addTask}>addTask</button>

        <ol>
          {tasks.map((task, index) => (
            <li key={index}>
              {task}
              <button onClick={() => deleteTask(index)}>delete</button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default ToDoList;
