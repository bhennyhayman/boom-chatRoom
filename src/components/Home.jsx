import { useData } from "../context/DataProvider"
import { data, useNavigate } from "react-router-dom";
import socket from "../lib/socket";
import { useEffect } from "react";

socket
const Home = () => {

  const {name, setName, setMsg, setUsers, setAllMsgs} = useData();
  const navigate = useNavigate();

  useEffect(()=>{
    socket.on("recieve", ()=> {
      setAllMsgs(data)
    })
  },[setName,setAllMsgs]);

  function handleStart(e){
    e.preventDefault();
    if(!name) return;

    socket.emit("userjoined", name);

    socket.on("joined", (data)=> {
      setMsg(data.message);
      setUsers(data.users);
      localStorage.setItem("usersOnline", JSON.stringify(data.users));
      setTimeout(()=>{
        setMsg("")
      },2000);
    })
    localStorage.setItem("name", name)
    navigate('/chat');
  }


  return (
    <div className='h-dvh'>
      <div className='flex flex-col mt-40 justify-self-center'>
         <div className='text-2xl text-center m-10'>ChatApp</div>
          <form onSubmit={handleStart} className='flex flex-col justify-center'>
            <input type="text" placeholder='Enter your username' className='border-1 px-3 py-1.5 rounded' onChange={(e)=>setName(e.target.value)} />
            <button type='submit' className='bBtn'>Start</button>
          </form>
      </div>

      <div className="p-1 m-1 text-center italic animate-bounce">Unique app for random conversations</div>
     
    </div>
  )
}

export default Home