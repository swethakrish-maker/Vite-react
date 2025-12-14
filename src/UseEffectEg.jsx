import React, { useEffect, useState } from 'react'

const UseEffectEg = () => {
    const [nums,setNums]=useState(1);
    useEffect(()=>{
        setNums(200);
        console.log("use Effect");
    },[nums])
  return (
    <>
    <h1>UseEffecct example</h1>
    <p>{nums}</p>
    <button onClick={()=>setNums(200)}>add</button>
    </>
  )
}

export default UseEffectEg;
//the diff bewtween usestate and useeffect is.........
//the usestate:the component rerenders whenever the value changes just like insta page profile pics changes means the whole page rerenders...
//the useeffect also do the same job but only once when the array is empty..
//the useEffect rerenders immediately when the variable which is kept inside the array changes...
// it also checks the value if we give the same input again it wont rerenders...
//eg is there above.....