import { useState } from 'react'
import Admin from './Admin'
import CoursePage from './Coursepage'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return isLoggedIn ? (
    <CoursePage onLogout={() => setIsLoggedIn(false)} />
  ) : (
    <Admin onLoginSuccess={() => setIsLoggedIn(true)} />
  )
}

export default App
