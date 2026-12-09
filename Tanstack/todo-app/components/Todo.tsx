import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/api";
import type { Todo } from "../Types/TodoTypes";
import "./Todo.css";

const TodoList = () => {
  const { data, isLoading, isError, error } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (isLoading) {
    return <div className="loading">Loading your todos...</div>;
  }

  if (isError) {
    return <div className="error">Error: {error.message}</div>;
  }

  return (
    <div className="todo-container">
      <div className="todo-header">
        <div>
          <h1>My Tasks</h1>
          <p>Organize your day, one task at a time.</p>
        </div>

        <div className="todo-count">{data?.length ?? 0} Tasks</div>
      </div>

      <div className="todo-list">
        {data?.map((todo) => (
          <div
            className={`todo-card ${todo.completed ? "completed" : ""}`}
            key={todo.id}
          >
            <input type="checkbox" checked={todo.completed} readOnly />

            <div className="todo-content">
              <span className="todo-title">{todo.title}</span>
              <span className="todo-id">Task #{todo.id}</span>
            </div>

            <span
              className={`todo-status ${todo.completed ? "done" : "pending"}`}
            >
              {todo.completed ? "Completed" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
