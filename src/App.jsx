import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import ChatRoom from './components/ChatRoom'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home />}/>
       <Route path='/chat' element={<ChatRoom />}/>
    </Routes>   
    </>
  )
}

export default App
