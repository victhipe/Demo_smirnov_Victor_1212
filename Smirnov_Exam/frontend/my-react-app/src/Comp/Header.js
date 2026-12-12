function Header({setPage,token,role}){
    function Exit(){
        alert("Вы вышли из аккаунта")
        localStorage.removeItem('token')
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
    return(
        <header >
            {token ? (<div className="header_not_solo">
                <div className="logo">АвтоЗаказ</div>
                <div className="group_flex">
                    <button onClick={()=>setPage("mycabinet")}>Личный кабинет</button>
                     <button onClick={()=>setPage("reservations")}>Формирование заявок</button>
                     {role === 'admin' && (<button onClick={()=>setPage("adminpanel")}>Панель админстратора</button>)}
                     <button onClick={()=>Exit()}>Выйти из аккаунт</button>
                </div>
            </div>) :(<div className="header_solo">
  <div className="logo">АвтоЗаказ</div> 
            </div>)}
        </header>
    )
}
export default Header;