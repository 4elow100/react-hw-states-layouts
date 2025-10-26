import './App.css'
import Store from "./components/Store.jsx";
import {useState} from "react";


function App() {
  const [state, setState] = useState("view_module")


  return (
    <>
      <Store state={state} onChangeState={() => setState(state === "view_list" ? "view_module" : "view_list")}/>
    </>
  )
}

export default App
