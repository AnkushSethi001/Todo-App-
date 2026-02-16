import { useState,useEffect } from 'react'
import Navbar from './Components/Navbar'
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import Footer from './Components/Footer';


import { v4 as uuidv4 } from 'uuid';
uuidv4();


function App() {
  const [todo, settodo] = useState("")
  const [ShowFinished, setShowFinished] = useState(true)

  const [ todos , settodos]=useState(() => {
 const saved = localStorage.getItem("todos")
 return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])
 
  
  const saveToLS = () => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const toggleFinished = () => {
      setShowFinished(!ShowFinished)
  }
  
  const HandleEdit = (e,id) => {
    let t= todos.filter(i=> i.id === id )
    settodo(t[0].todo)
    let newtodo = todos.filter(item=>{
      return item.id!==id
    })
    settodos(newtodo)
    saveToLS()
  } 

  const HandleDelete = (e,id) => {
     const isConfirmed = window.confirm("Please Confirm for Delete List ")
    if (!isConfirmed){
      e.preventDefault()
    }

    else {let newTodos2 = todos.filter(item => {
      return item.id!==id
    })
    settodos(newTodos2)
    saveToLS()}
    
  }

  const HandleAdd = () => {
        settodos([ ...todos , {id: uuidv4(), todo , isCompleted : false}])
        settodo("")
        saveToLS()
      } 
    const handleKeyDown = (event) => {
    if (event.key === 'Enter'&& todo.length >= 3) {
      HandleAdd();
    }
  }

  const handleChange = (e) => {
        settodo(e.target.value)
      } 


  const handleCheckBox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos] ;
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    settodos(newTodos)
    saveToLS()
  }

  const handleLogout = (e) => {
    const isConfirmed = window.confirm("Are you Sure! You want to Erase All ToDo Lists")
    if (!isConfirmed){
      e.preventDefault()
    }
    else {localStorage.clear();
    settodos([])}
    
  }


  return (
    <>
     <Navbar/>
     <div className=" mx-3 container md:mx-auto my-5 rounded-xl p-5 bg-violet-100  min-h-[80vh] md:w-1/2 "> 
      <h1 className='font-bold text-center text-2xl'> iTask-Manage your todos at one place </h1>
      <br/>
      <hr className='opacity-20 ' />
      <div className="AddTodo my-5 flex flex-col gap-4">
        <h2 className='text-lg font-bold'>Add a Todo</h2>
        <div className="flex">
      <input onChange={handleChange}  onKeyDown={handleKeyDown} value={todo} type="text" placeholder='Input Todo'  className='bg-white w-full rounded-full px-5 py-1 '/>
      <button onClick={HandleAdd} disabled={todo.length < 3 } className='bg-violet-800 disabled:bg-violet-600 hover:bg-violet-950 p-4 py-2 text-sm font-bold text-white rounded-full mx-2'>Save</button>
      </div>
      </div>
      <h2 className='text-lg font-bold'>Your Todos :</h2>
      <input className='my-4' onChange = { toggleFinished} type="checkbox" checked={ShowFinished} /> 
      <label className='mx-2' htmlFor="show">Show Finished</label>
      <br />
      <hr className='opacity-20 ' />
       
      <br />
      <div className="todos">
        {todos.length === 0 && <div className='m-5'> No Todos to Display </div> }
        {todos.map(item =>{

       return  (ShowFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 my-3 justify-between">
        <div className='flex gap-5'>
        <input name={item.id} onChange={handleCheckBox} type="checkbox" checked={item.isCompleted} id="" />
        <div className={item.isCompleted?"line-through": ""}>{item.todo} </div>
        </div>
        <div className='buttons flex h-full'>
          <button onClick={ (e)=>HandleEdit (e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdEdit />

</button>
          <button onClick={ (e) => HandleDelete(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete /></button>
        </div>
      </div>
      })}
      <div className='flex justify-center my-9'>
      <button onClick={handleLogout} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'> Erase All </button>
      </div>
      </div>
     </div>
     <Footer/>
    </>
  )
}

export default App


