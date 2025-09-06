import React, { useState } from 'react'
import Key from './Key'

const Calculator = ({keys}) => {
  const [disval,setDisVal]=useState("")
  const Arr=[]
  

   const Addvalue = (items) => {
    if(items==='X'){
      setDisVal(disval)
      

    }
    else if (items === "C") {
      setDisVal("")
    } 
    else if (items === "=") {
      try {
        // eslint-disable-next-line no-eval
        setDisVal(eval(disval).toString())  // simple eval for now
      } catch {
        setDisVal("Error")
      }
    } 
    else {
      setDisVal(disval + items)  // append new item
    }
  }
   
  return (
    <div className='flex mx-auto'>
    <div className='bg-gray-300 rounded px-5 py-2 w-72'>
      <p className='px-20'>Calculator</p>
    <div className='w-63 flex flex-wrap gap-2' >  
      <input className='w-62 bg-white rounded outline-none p-2' readOnly value={disval}/>
    {keys.map((items,index)=>{
      return( <Key key={index} val={items} onButtonClick={()=>Addvalue(items)}/>)
    })}
    </div>
    </div>
    </div>
  )
}

export default Calculator;