
const TodoItem = ({ id, text, completed, onTap, onDelete }) => {
    return (
      <li style={{ margin: "10px" }}>
        <span
          onClick={() => onTap(id)}
          style={{
            textDecoration: completed ? "line-through" : "none",
            cursor: "pointer",
          }}
        >
          {text}
        </span>
        <button onClick={() => onDelete(id)} style={{ marginLeft: "10px" }}>
          ❌
        </button>
      </li>
    );
  };  

export default TodoItem