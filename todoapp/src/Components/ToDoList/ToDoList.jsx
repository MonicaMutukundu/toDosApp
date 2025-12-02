import "../ToDoList/ToDoList.css";
export default function ToDoList({todos,onToggle}){
    <div className="container">
        <ul>
            {todos.map((todo,index)=>(
                <li key={todo.id}>
                    <span className="content">{todo.text}</span>
                    <span className={todo.completed?'completed':'pending'}>
                        {todo.completed ? 'Completed' : 'Pending'}
                    </span>
                    <button className="btn btn-warning"
                    onClick={()=>{onToggle(index)}}
                    >
                        Toggle
                    </button>

                </li>
            ))}
        </ul>
    </div>
    
}