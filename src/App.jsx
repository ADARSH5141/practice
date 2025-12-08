import { useState } from 'react'
import './App.css';
import { v4 as uuidv4 } from 'uuid';

function App() {
  let [task,setTask] = useState([{tasks:"sample task",id: uuidv4(),isDone: false}])
  let [type,setType] = useState("");

  let typeHandler = (e)=>{
    setType(e.target.value);
  }

  let addTaskHandler = ()=>{
    setTask((prev)=>{
      return [...prev,{tasks: type,id: uuidv4(),isDone: false}]
    })
    setType("");
  }
 
  let deleteHandler = (id)=>{
    setTask((prev)=> prev.filter((item)=> item.id !== id));
  }
  let uppercaseAllhandler = ()=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        return {
          ...el,
          tasks: el.tasks.toUpperCase()
        }
      })
    })
  }
  let uppercaseOneHandler = (id)=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        if(el.id === id){
          return {
            ...el,
            tasks: el.tasks.toUpperCase()
          }
        }
        else{
          return el
        }
      })
    })
  }
  let workDoneOne = (id)=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        if(el.id === id){
          return {
          ...el,
          isDone: true
          }
        }else{
          return el
        }
      })
    })
  }

  let OneNormal = (id)=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        if(el.id === id){
          return {
          ...el,
          isDone: false
          }
        }else{
          return el
        }
      })
    })
  }
  let workDoneAll = ()=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        return {
          ...el,
          isDone: true
        }
      })
    })
  }
  let allDone = ()=>{
    setTask((prev)=>{
      return prev.map((el)=>{
        return {
          ...el,
          isDone: false
        }
      })
    })
  }
  return (
    <>
      <input type="text" value={type} onChange={typeHandler} autoFocus/>
      <button onClick={addTaskHandler}>Add Task</button>
      <hr style={{backgroundColor: "purple",height: "3px"}}/>
      <h2>Your are typing :- {type}</h2>
      <hr style={{backgroundColor: "purple",height: "3px"}}/>

      <ul>
        {
          task.map((el)=>{
            return <li key={el.id} 
            style={{textDecoration: el.isDone && "line-through"}}
            >{el.tasks} &nbsp;&nbsp;
            <button onClick={()=> deleteHandler(el.id)}>Delete</button>
            <button onClick={()=> uppercaseOneHandler(el.id)}>Uppercase one</button>
            <button onClick={()=> workDoneOne(el.id)} onDoubleClick={()=> OneNormal(el.id)}>Done</button>
            </li>
          })
        }
      </ul>

      <button onClick={uppercaseAllhandler}>Uppercase All</button>
      <button onClick={workDoneAll} onDoubleClick={allDone}>Done</button>

    </>
  )
}

export default App
