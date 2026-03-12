import React, { useEffect, useState } from 'react'

const ProgressBar = ({progress}) => {
    const[animated,setAnimated]=useState(0)
    useEffect(()=>{
        setTimeout(()=>{
            setAnimated(progress)
        })
    },100)
  return (
    <>
   
    <div className='outer'>
      <div className='inner' 
      style={{
        width:`${animated}%`, 
        color:`${animated<5?"black":"white"}`,
        // transform:`translateX(${animated-100}%)`
      }}
      role='progressbar'
      aria-valuenow={progress}
      aria-valuemax="100"
      aria-valuemin="0"
      
      >
        {progress}%
      </div>
    </div>
    </>
  )
}

export default ProgressBar
