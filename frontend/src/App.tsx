import './App.css'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Home from './Home'
import Chat from './Chat'
import Letter from './Letter'
import Login from './Login'
import Signup from './Signup'
import Notes from './Notes'
import Photos from './Photos'
import Videos from './Videos'
import Dmain from './Dmain'
import Memories from './Memories'
import Moods from './Moods'

function App() {


  return (
    <div className='app-bg'>
      <Routes>
        <Route element={<Dmain />}>
          <Route path="/" element={<Home />} />
          <Route path="chats" element={<Chat />} />
          <Route path="letter" element={<Letter />} />
          <Route path="notes" element={<Notes />} />
          <Route path="images" element={<Photos />} />
          <Route path="videos" element={<Videos />} />
          <Route path="memories" element={<Memories />} />
          <Route path="moods" element={<Moods />} />
        </Route>
        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
