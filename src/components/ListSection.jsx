export default function ListSection({ todoItem, items, onDelete }) {
  // const Item = ["Sample Item"];
  return (
    <>
      <h1 className="header">Todo List</h1>
      {items.length === 0 ? (
        <p>No items in the list. Add todos</p>
      ) : (
        <ul className="list">
          {items.map((item, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" /> {item}
              </label>
              <button className="btn btn-danger" onClick={() => onDelete(i)}>
                {" "}
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
