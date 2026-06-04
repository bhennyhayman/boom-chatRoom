import React, { useEffect, useRef, useState} from 'react'
import { useData } from '../context/DataProvider'
import { FaUser } from "react-icons/fa"
import socket from "../lib/socket"
import { useNavigate } from 'react-router-dom'


const ChatRoom = () => {

  const {name,setName,allMsgs, setAllMsgs, msg, users,setUsers} = useData();
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const lastMsg = useRef(null);
  const [userleft, setUserleft] = useState("");

  useEffect(()=>{
    socket.on("receive", (data)=>{
      setAllMsgs(data);
      localStorage.setItem("messages", JSON.stringify(data));
    });
    console.log(allMsgs);

    socket.on("userLeft", (data)=>{
      setUsers(data.users)
      setUserleft(`${data.name} left the chatroom`);

      setTimeout(()=>{
        setUserleft("");
      }, 2000)
    })

    if (lastMsg.current) {
      lastMsg.current.scrollIntoView({ behavior: "smooth" });
    }
  },[])

  useEffect(() => {
    if (lastMsg.current) {
      lastMsg.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [allMsgs]);



  function handleText(e){
    e.preventDefault();
    if(!text) return;
    const textObj = {id: Date.now(), text, sender: name}

    socket.emit("sentMsg", textObj);

    socket.on("receive", (data)=>{
      setAllMsgs(data);
      localStorage.setItem("messages", JSON.stringify(data));
    })
    console.log(allMsgs);
    setText("");

  }

  function endChat(){
    setName("");
    localStorage.removeItem("name");

    socket.emit("endChat", name);
    navigate('/')

  }

  return (
    <div className='h-screen flex flex-col'>
      <p className='m-5 text-2xl text-center'>ChatRoom</p>
      
      <div className='flex justify-between items-center px-2'>
        <div className='font-bold text-[16px] m-2'>Welcome {name || "user"}</div>
        <div className=' text-red-500 font-bold' onClick={endChat}>End Chat</div>
      </div>

      <div className='px-4'>Online Users: {users || 0} </div>

      <div className='flex-1 bg-gray-200'>
        {msg && <p className='text-center'> {msg}</p>}
        {userleft && <div className='text-center p-1'>{userleft} </div>}
        {allMsgs.length > 0 ? 
              <div className='my-3 px-2'>
                {allMsgs.map((msg, index)=> (
                    <div key={index}
                    className='min-md:w-200 min-md:mx-auto' 
                    ref={index === allMsgs.length - 1 ? lastMsg : null}>
                        <div className={`flex ${msg.sender !== name ? "flex-row-reverse": ""} items-center`}>
                          <div className={`${msg.sender == name ? "bg-[#2932b891]" : "bg-[#15d8ce]"} my-0.5 text-white w-[80%] rounded mx-3 p-2 my-1'`} > 
                            <div>{msg.text}</div>
                            <p className='text-[12px] mt-2 text-black'>{new Date(msg.id).toLocaleString().split(",").join("-")}</p>
                          </div>
                          <div className='w-10 mx-auto text-center'>
                            <FaUser className='mx-auto' size={20}/>{msg.sender === name ? "You": msg.sender}</div>
                        </div>
                    </div>
                )
                )}
              </div>: "" }
        
        

      </div>

      <form onSubmit={handleText} className='h-20 mx-auto'>
        <input type="text"
        value={text}
        onChange={(e)=>setText(e.target.value)} 
        className='input'
        placeholder='Enter your message' />
        <button type='submit' className='bg-blue-500 py-2 px-3 text-white rounded cursor-pointer hover:bg-blue-800'>Send</button>
      </form>

    </div>
  )
}

export default ChatRoom