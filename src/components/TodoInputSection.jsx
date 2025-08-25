export default function TodoInputSection({ todoItem, onTextChange, handleSubmit }) {
  
  return (
    <>
      <form className="new-item-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="item">New Item</label>
          <input
            type="text"
            name="item"
            id="item"
            value={todoItem}
            placeholder="Add..."
            onChange={(e) => onTextChange(e.target.value)}
          />
        </div>
        <button className="btn">Add</button>
      </form>
    </>
  );
}
