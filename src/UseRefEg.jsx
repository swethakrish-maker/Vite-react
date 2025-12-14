import React,{useRef} from 'react'

const UseRefEg = () => {
    const inputref= useRef(null);

  return (
    <div>
        <h1>UseRef example</h1> 
        <p>Enter your name:</p>
        <input ref= {inputref} type="text" ></input>
        <button onClick={()=>console.log(inputref.current?.value)}>Show name</button>
        {/* current is the tag name current.value means the value of that tag....
        if we r not assigned the value to the current just like the diffhooks omponent */}
    </div>
  )
}

export default UseRefEg;
//to reduce the rerenders again and again we use useref ,but to show immediately in the screen we should use useStatehook only
//we can access it anytime whenever we needed by using its ref...