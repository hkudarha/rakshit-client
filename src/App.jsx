import React from 'react'
import RouterPages from './RouterPages'
import { BrowserRouter } from "react-router-dom";
import AnimatedCursor from './AnimatedCurso';
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <AnimatedCursor/>
        <RouterPages />
      </BrowserRouter>
    </div>
  )
}

export default App