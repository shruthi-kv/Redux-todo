import "./App.css";
import react, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AddToDoAction, RemoveToDoAction } from "./Actions/TodoActions";

function App() {
  const [todo, setTodo] = useState();
  const dispatch = useDispatch();
  const Todo = useSelector((state) => state.Todo);
  const { todos } = Todo;




  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(AddToDoAction(todo));
  };

  const removeHandler = (t) =>{
    dispatch(RemoveToDoAction(t))

  }

  return (
    <div className="App">
      <header className="App-header">
        <h2>To-Do App</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Type the task here..."
            className="input"
            onChange={(e) => setTodo(e.target.value)}
          />
          <button type="submit" className="addButton">
            Add
          </button>
        </form>

        <ul className="allToDo">
          {todos &&
            todos.map((t) => {
              return (
              <li key={t.id} className="singleToDo">
                <span className="todoText">{t.todo}</span>
                <button type="submit" className="removeSubmit" onClick={()=> removeHandler(t)}>
                  Remove
                </button>
              </li>
              );
            })}
        </ul>
      </header>
    </div>
  );
}

export default App;
