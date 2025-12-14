//all three hooks diff
import React,{useState,useRef,useEffect} from 'react'

const Diffhooks = () => {
  const [inp,setInp]= useState("");
  const inpref=useRef();
  useEffect(()=>{inpref.current=inp},[inp])
  const display=()=>{
    console.log(inpref.current);
  }
 

  return (
    <div><h1>ref_state_effect:-differrences</h1>
    <p>enter your name:</p>
    <input value={inp} type="text" onChange={(event)=>setInp(event.target.value)} ref={inpref}/>
    <p>the name is {inp}</p>
    {/* USE STATE:Here when we r giving the input or changing the input ,
    the whole component rerenders and giving the up to date changes to the <para> tag */}
   <p>the name is {inpref.current}</p>
   <button onClick={display}>Show useRef use</button>

   {/* here u can see the diff on ref and state hook.....
   when the input value changes it wont reflect on ref hook but it reflect on state hook
   cuz,the ref hook dont work when the value changes,it works when we need the referenced value. 
   USE EFFECT: should be use to handle useref for safety purpose...*/}

    </div>

  )
}

export default Diffhooks;