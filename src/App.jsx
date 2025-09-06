import React from 'react'
import Message from './components/Message'
import Calculator from './components/Calculator'


const App = () => {
  const Calculator_key=['1','2','3','/','4','5','6','+','7','8','9','-','%','0','*','=','C','X']
  return (
    <div className='px-[5vh] sm:px-[7vh] md:px-[9vh] lg:px-[11vh]'>
      <div className='flex flex-col gap-10 sm:flex-row justify-center py-10'>
        <Message/>
        <Calculator keys={Calculator_key}/>
        
        </div>

      </div>

  )
}

export default App