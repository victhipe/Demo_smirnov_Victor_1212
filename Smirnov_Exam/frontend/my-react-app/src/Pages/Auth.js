import { useState } from "react";

function Auth({setPage}){
    const [login,setLogin] = useState('');
     const [password,setPassword] = useState('');
      
         const [warn,setWarn] = useState('');
       
         
         async function handleAuth(){
           
            const res = await fetch("http://localhost:9000/auth",{
                method:"POST",
                headers: {'content-type':'application/json'},
                body: JSON.stringify({login,password})
            })
            const data = await res.json();
            setWarn(data.message);
            if(res.ok){
                localStorage.setItem('token',data.token)
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
         }
    return(
        <div className="flex_main_authreg">
                       <h1>Регистрация</h1>
                       <div className="flex_box_input">
                           
                             <div>
                                Логин: <input onChange={(e)=>setLogin(e.target.value)} placeholder="Логин"/>
                            </div>
                             <div>
                                Пароль: <input onChange={(e)=>setPassword(e.target.value)} placeholder="Пароль"/>
                            </div>
                       </div>
                       <div  className="flex_button">
                        <h4>{warn}</h4>
                        <button onClick={()=>handleAuth()}>Авторизоваться</button>
                         <button onClick={()=>setPage("register")} className="button_two">Ещё не зарегистрированы? Регистрация</button>
                       </div>
        </div>
    )
}
export default Auth;