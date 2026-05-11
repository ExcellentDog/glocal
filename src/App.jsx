import { useState } from 'react';
import './App.css';

// TodoItem 컴포넌트
// 부모(App)에서 받은 todo, onToggle, onDelete를 props라고 함
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <span
        className={todo.done ? 'todo-text done' : 'todo-text'}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>

      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  );
}

function App() {
  // State: 화면에서 바뀌는 값을 저장하는 공간
  const [inputText, setInputText] = useState('');

  const [todos, setTodos] = useState([
    { id: 1, text: 'JSX 공부하기', done: false },
    { id: 2, text: 'Props 이해하기', done: false },
    { id: 3, text: 'State 사용하기', done: false },
  ]);

  // 할 일 추가 함수
  const addTodo = () => {
    const trimmedText = inputText.trim();

    if (trimmedText === '') {
      alert('할 일을 입력해 주세요!');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedText,
      done: false,
    };

    setTodos([...todos, newTodo]);
    setInputText('');
  };

  // 할 일 완료/취소 함수
  const toggleTodo = (id) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done };
      }

      return todo;
    });

    setTodos(newTodos);
  };

  // 할 일 삭제 함수
  const deleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  const leftTodoCount = todos.filter((todo) => todo.done === false).length;

  return (
    <div className="app">
      <div className="todo-box">
        <h1>📝 To-do 리스트</h1>
        <p className="sub-title">해야 할 일을 추가하고, 완료하면 클릭해 보세요!</p>

        <div className="input-area">
          <input
            type="text"
            placeholder="할 일을 입력하세요"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                addTodo();
              }
            }}
          />

          <button onClick={addTodo}>등록</button>
        </div>

        <p className="count-text">
          남은 할 일: {leftTodoCount}개
        </p>

        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;