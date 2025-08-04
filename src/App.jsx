import { useState } from 'react'
import './App.css'
import PrivacyPolicy from './components/PrivacyPolicy'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>Hello world</h1> */}
      <PrivacyPolicy/>
    </>
  )
}

export default App
