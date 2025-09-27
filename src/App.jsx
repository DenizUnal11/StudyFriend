import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainMenubutton from './components/custom/MainMenuButton'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='h-screen w-screen flex flex-col gap-10 justify-center items-center border-8 border-red-700'>
      <h1>
         Start Studying Now, we are watching you!
      </h1>
      <div className='flex flex-col border-8 w-6/12 gap-10 h-2/6 justify-between mt-[10%]'>
        <MainMenubutton title = "Click this button"></MainMenubutton>
        <MainMenubutton title = "Click this button"></MainMenubutton>
      </div>
    </div>
    </>
  )
}

export default App
