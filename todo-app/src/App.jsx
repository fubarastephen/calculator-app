import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [taskInput, setTaskInput] = useState("");

  const [tasks,setTasks] = useState(()=>{
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  useEffect(() =>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } [tasks]);

  const addTask = () => {
    if (!taskInput.trim()) return;
    setTasks([...tasks, {text: taskInput, completed: false}]);
  };

  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((task, i) =>{
      i === index ? {...task,completed: !task.completed} : task;
    });
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((i) => i !== index);
    setTasks(updatedTasks);
  };

 

  return (
    <div className="container">
      <h2 className="text-center mb-4">React Todo App </h2>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter a task"
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addTask}>  
          Add Task
          </button>
      </div>

    ul
    </div>
  );
}

export default App;
