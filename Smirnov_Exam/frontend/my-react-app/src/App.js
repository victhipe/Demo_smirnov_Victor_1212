
import './App.css';
import { useEffect, useState } from 'react';
import Register from './Pages/Register';
import Auth from './Pages/Auth';
import Reservations from './Pages/Reservations';
import Header from './Comp/Header';
import AdminPanel from './Pages/AdminPanel';
import MyCabinet from './Pages/MyCabinet';

function App() {

  const [token] = useState(localStorage.getItem("token") || "");
    const [page,setPage] = useState(token ? "mycabinet" :"register");
  const [userid,setUserid] = useState('');
  const [role,setRole] = useState('');
  const Pages = {
    "register": <Register setPage={setPage}/>,
    "auth": <Auth setPage={setPage}/>,
    "reservations": <Reservations userid={userid}/>,
    "adminpanel": <AdminPanel/>,
    "mycabinet": <MyCabinet userid={userid}/>
  }
  useEffect(()=>{
    if(!token){
      return
    }else{
     const payload = token.split(".")[1];
     const decode = JSON.parse(atob(payload));
      setRole(decode.role);
      setUserid(decode.id)
    }
  },[token])
  return (
    <div className="App">
   
      <Header role={role} token={token} setPage={setPage}/>
      {Pages[page]}
    </div>
  );
}

export default App;
