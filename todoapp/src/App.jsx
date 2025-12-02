
import ToDoForm from "./Components/ToDoForm/ToDoForm";
import ToDoList from "./Components/ToDoList/ToDoList";
import { useState } from "react";
import "../src/App.css";
function App() {
  
  const [todos,setTodos]=useState([]);
  const createToDos=(text)=>{
    setTodos([...todos,{id:todos.length+1,text,completed:false}])

  }
  const toggleTodo=(index)=>{
    const list=[...todos];
    list[index].completed=!list[index].completed;
    setTodos(list);
  }

  return (
    <>
    <h1>To Do App</h1>
    <ToDoForm onCreateTodo={createToDos}/>
    <ToDoList todos={todos} onToggle={toggleTodo}/>
      
     
    </>
  )
}

export default App
