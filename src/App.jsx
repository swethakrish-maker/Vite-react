import Hello from "./Hello.jsx"
import UseEffectEg from "./UseEffectEg.jsx";
import UseRefEg from "./UseRefEg.jsx";
import UseStateEg from "./UseStateEg.jsx";
import Diffhooks from "./diffhooks.jsx"


function Hii() {
  const constant = {
    name: "Swetha",
    age: 20,
    Dept: "Information Technology"
  }
  return <div>
    <h1>hii</h1>
    <Hello {...constant} />
    <UseStateEg />
    <UseEffectEg />
    <UseRefEg />
    <Diffhooks />
  </div>
}

export default Hii;