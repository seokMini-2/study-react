import "./TodoItem.css";

const TodoItem = ({ id, isDone, content, date, onUpdate, onDelete }) => {
  const onChangedCheckbox = () => {
    onUpdate(id);
  };

  const onClickedButton = () => {
    onDelete(id);
  };

  return (
    <div className="TodoItem">
      <div>
        <input onChange={onChangedCheckbox} checked={isDone} type="checkbox" />
      </div>
      <div className="content">{content}</div>
      <div className="date">{new Date(date).toLocaleDateString()}</div>
      <div>
        <button onClick={onClickedButton}>삭제</button>
      </div>
    </div>
  );
};

export default TodoItem;
