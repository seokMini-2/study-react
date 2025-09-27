import "./Editor.css";
import { useRef, useState } from "react";

const Editor = ({ onCreate }) => {
  const [content, setContent] = useState("");
  const inputRef = useRef();
  const onChangeContent = (e) => {
    setContent(e.target.value);
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13) {
      onSubmit();
    }
  };

  const onSubmit = () => {
    if (!content) {
      inputRef.current.focus();
      alert("내용을 입력하세요!");
      return;
    } else {
      onCreate(content);
      setContent("");
    }
  };

  return (
    <div className="Editor">
      <input
        ref={inputRef}
        onKeyDown={onKeyDown}
        onChange={onChangeContent}
        value={content}
        placeholder="새로운 Todo..."
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
};

export default Editor;
