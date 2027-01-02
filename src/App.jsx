import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [items, setItems] = useState(() =>
    JSON.parse(localStorage.getItem('items')) ?? []
  )

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items))
  }, [items])
  function addItem(e) {
    e.preventDefault()
    if (text.trim() === '') return
    setItems([...items, { id: crypto.randomUUID(), name: text, done: false }])
    setText('')
  }

  function toggle(id) {
    setItems(items.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  function removeItem(id) {
    setItems(items.filter((item) => item.id !== id))
  }
    function removeAll() {
    setItems([])
  }

  const remaining = items.filter((item) => !item.done).length

  return (
    <main>
      <h1>バナー制作チェックリスト</h1>
      <form onSubmit={addItem}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button>追加</button>
      </form>
      <p>残り {remaining} 件</p>
      <button onClick={removeAll}>全て削除</button>
      {items.map((item) => (
        <div key={item.id}>
          <label>
            <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
            {item.name}
          </label>
          <button onClick={() => removeItem(item.id)}>削除</button>
        </div>
      ))}
    </main>
  )
}

export default App