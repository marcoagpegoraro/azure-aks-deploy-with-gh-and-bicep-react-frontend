import { useRef, useState, useEffect } from 'react'
import Toastify from 'toastify-js'

type Todo = {
  id: string,
  text: string
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const inputRef = useRef<HTMLInputElement>(null);
  
  const getTodos = () => {
    fetch(import.meta.env.VITE_API_URL + '/api/todos')
      .then(response => response.json())
      .then(data => {
        console.log('Fetched todos:', data)
        setTodos(data)
      })
      .catch(error => {
        console.error('Error fetching todos:', error)
        showErrorToast('Error fetching todos')
      })
  }

  // Fetch todos when the component mounts
  useEffect(() => {
    getTodos()
  }, [])

  const handleSaveTodo = (todo: string) => {
    fetch(import.meta.env.VITE_API_URL + '/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: todo }),
    })
    .then(response => response.json())
    .then(data => {
      getTodos()
    })
    .catch(error => {
      console.error('Error saving todo:', error)
      showErrorToast('Error saving todo')
    })
  }

  const handleDeleteTodo = (todo: Todo) => {
    fetch(import.meta.env.VITE_API_URL + '/api/todos/' + todo.id, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    })
    .then(data => {
      getTodos()
    })
    .catch(error => {
      console.error('Error deleting todo:', error)
      showErrorToast('Error deleting todo')
    })
  }

  const showErrorToast = (message: string) => {
    Toastify({
      text: message,
      duration: 3000,
      gravity: "top",
      position: "right",
      backgroundColor: "red",
    }).showToast();
  }

  return (<>
    <main className="container" style={{display: 'flex', justifyContent: 'center'}}>
      <article style={{width: '50%'}}>
        <h1>Todo List!</h1>
        
          <article>
            <input type="text" placeholder="What needs to be done?" ref={inputRef} />
            <footer style={{display: 'flex', justifyContent: 'right'}}>
              <button style={{float: 'left'}} onClick={() => inputRef.current && handleSaveTodo(inputRef.current.value)}>&nbsp;&nbsp;Add&nbsp;&nbsp;</button>
            </footer>
          </article>

  
        <hr></hr>
          {todos.map((todo, index) => (
            <article key={index} style={{ 
                "display": "flex", 
                "justifyContent": "space-between", 
                "width": "100%" 
              }}>
              {todo.text} 
            <button onClick={() => handleDeleteTodo(todo) } style={{backgroundColor: 'brown'}}>Delete</button>
            </article>
          ))}
      </article>
    </main>
  </>)
}

export default App
