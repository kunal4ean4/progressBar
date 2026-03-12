import React from 'react'
import ProgressBar from './components/ProgressBar'

const App = () => {
  const bars=[0,1,5,10,25,40,55,70,88,100]
  return (
    <>
    <h1 style={{textAlign:"center"}}>Progress Bar</h1>
     {bars.map((value)=>{
      return <ProgressBar key={value} progress={value}/>
     })}
    </>
   
  )
}

export default App
