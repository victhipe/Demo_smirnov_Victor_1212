import { useState } from "react";

function Register({setPage}){
    const [login,setLogin] = useState('');
     const [password,setPassword] = useState('');
      const [fullname,setFullname] = useState('');
       const [email,setEmail] = useState('');
        const [phone,setPhone] = useState('');
         const [warn,setWarn] = useState('');

         function changePhone(e){
            const v = e.target.value
               .replace(/\D/g,"")
            .replace(/^\8/,"")
            .slice(0,10)
            let result = "8(" + v.slice(0,3);
            if(v.length > 3){ result += ")-" + v.slice(3,6)}
            if(v.length > 6){ result += "-" + v.slice(6,8)}
            if(v.length > 8){ result += "-" + v.slice(8,10)}
            setPhone(v ? result : "")
         }
         
         async function handleRegister(){
            const loginCheck = /^[a-zA-Z0-9]+$/
            const fullnameCheck = /^[а-яА-ЯёЁ ]+$/;
            if(!fullnameCheck.test(fullname)){
                return setWarn("Только кириллица и пробелы!")
            }
            if(!fullname.length > 3){
                return setWarn("Введите фио")
            }
            if(!phone.length > 10){
                return setWarn("Введите номер телефона")
            }
            if(!email.length > 3){
                return setWarn('Введите почту')
            }
             if(!loginCheck.test(login)){
                return setWarn("Только цифры и латиница!")
            }
            if(!email.includes("@") || !email.includes(".")  ){
                return setWarn("Почта некорреткна")
            }
            if(password.length<8){
                return setWarn("Пароль должен быть как минимум 8 символов")
            }
            if(login.length < 6){
                return setWarn("Логин должен быть как минимум 6 символов")
            }
            const res = await fetch("http://localhost:9000/register",{
                method:"POST",
                headers: {'content-type':'application/json'},
                body: JSON.stringify({login,password,email,fullname,phone})
            })
            const data = await res.json();
            setWarn(data.message)
         }
    return(
        <div className="flex_main_authreg">
                       <h1>Регистрация</h1>
                       <div className="flex_box_input">
                            <div >
                                Логин: <input onChange={(e)=>setLogin(e.target.value)}  placeholder="Введите Логин"/>
                            </div>
                             <div>
                                ФИО: <input onChange={(e)=>setFullname(e.target.value)}  placeholder="Введите ФИО"/>
                            </div>
                             <div>
                                Пароль: <input onChange={(e)=>setPassword(e.target.value)}  placeholder="Введите пароль"/>
                            </div>
                             <div>
                                Почта: <input onChange={(e)=>setEmail(e.target.value)} placeholder="Введите почту"/>
                            </div>
                             <div>
                                Номер телефона: <input onChange={changePhone} placeholder="8(XXX)XXX-XX-XX" value={phone} />
                            </div>
                       </div>
                       <div className="flex_button">
                        <h4>{warn}</h4>
                        <button onClick={()=>handleRegister()}>Создать пользователя</button>
                         <button onClick={()=>setPage("auth")} className="button_two">Есть аккаунт? Авторизация</button>
                       </div>
        </div>
    )
}
export default Register;