import { useContext, useState } from "react";
import DataContext from "./DataContext";

export const DataProvider = ({ children }) => {
  const [name, setName] = useState(()=>{
    const saved = localStorage.getItem("name")
    if(!saved) return "";
    return saved;
  });
  const [allMsgs, setAllMsgs] = useState(()=>{
    const savedMessages = localStorage.getItem("messages")
    if(!savedMessages) return [];
    return JSON.parse(savedMessages);
  });
  const [msg, setMsg] = useState("");
  const [users, setUsers] = useState(()=>{
    const saved = localStorage.getItem("usersOnline")
    if(!saved) return 0;
    return JSON.parse(saved);
  });

  return (
    <DataContext.Provider value={{ name, setName, allMsgs,setAllMsgs, msg, setMsg,setUsers, users}}>
      {children}
    </DataContext.Provider>
  );
};

// custom hook to access the context
export const useData = () => {
  return useContext(DataContext);
};