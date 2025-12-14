import React, { useState } from 'react'

const UseStateEg = () => {
    
    let [num,setnum]=useState(1);
    const addition=()=>{
        setnum((cv)=>{
            return cv+1;
        });
    };
 
  return (
    <div>
        <h1>UseState example</h1>
    <h1>{num}</h1>
    <button onClick={addition}>Add</button>
    </div>
  )
}

export default UseStateEg