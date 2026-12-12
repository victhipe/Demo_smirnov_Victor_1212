import { useEffect, useState } from "react";

function AdminPanel(){
    const [reservations,setReservations] = useState([]);
    const [reviews,setReviews] = useState([]);
      const [changeStatus,setChangeStatus] = useState({});
   useEffect(()=>{
     fetch(`http://localhost:9000/reservationsforadmin`)
    .then(res=>res.json())
    .then(data=>setReservations(data))
   },[])
   useEffect(()=>{
    fetch(`http://localhost:9000/reviewsforadmin`)
    .then(res=>res.json())
    .then(data=>setReviews(data))
   },[])
 async function handleChangeStatus(id){
    if(!changeStatus){
        return alert("Выберите статус!")
    }
    const status = changeStatus[id];
    const res = await fetch(`http://localhost:9000/statusChange/${id}`, {
        method: "PUT",
        headers: {"content-type": 'application/json'},
        body: JSON.stringify({status})
    })
    const data = await res.json();
    alert(data.message);
    setReservations(prev=>prev.map(x=>x._id === id ? {...x,status}:x))
 }
    return(
        <div className="cabinet_flex">
            <h1>Панель админастратора</h1>
            <h2>Заявки пользователей:</h2>
              {
                reservations.length === 0 ? (<div>
                    <h4>Нету отзывов</h4>
                </div>) : (<div>
                   {
                        reservations.map(
                            i => 
                            (
                                <div className="box">
                             <div>  Класс автомобиля: {i.typeCar}</div>
                                <div>  Тип кузова: {i.classCar}</div>
                                <div>  Способ получения: {i.typeCar}</div>
                                <div>  Способ оплаты: {i.typeCar}</div>
                                <div>Статус: {i.status} </div>
                                <div>Время и дата: {new Date(i.dateTimeReservation).toLocaleDateString()}  {new Date(i.dateTimeReservation).toLocaleTimeString()}</div>
                                <div>
                                    <h3>Данные оставившего заявку:</h3>
                                    <div>Номер телефона: {i.user.phone}</div>
                                     <div>Почта: {i.user.email}</div>
                                      <div>ФИО: {i.user.fullname}</div>
                                </div>
                                <div>
                                    <h3>Изменить статус</h3>
                                    Машина назначена
                                    <input onChange={(e)=>setChangeStatus(prev=>({...prev,[i._id]:e.target.value}))} value="Машина назначена" type="radio" name="status"/>
                                    Завершено
                                      <input onChange={(e)=>setChangeStatus(prev=>({...prev,[i._id]:e.target.value}))} value="Завершено" type="radio" name="status"/>
                                    <button onClick={()=>handleChangeStatus(i._id)}>Сменить статус</button>
                                    </div>
                                    </div>
                            )
                        )
                    }
                </div>)
            }

            <h2>Отзывы пользователей:</h2>
            {
                reviews.length === 0 ? (<div>
                    <h4>Нету отзывов</h4>
                </div>) : (<div>
                    {
                        reviews.map(
                            i => 
                            (
                                <div className="box">
                                    <div>Отзыв: {i.review}</div>
                                     <h3>Данные оставившего заявку:</h3>
                                    <div>Номер телефона: {i.user.phone}</div>
                                     <div>Почта: {i.user.email}</div>
                                      <div>ФИО: {i.user.fullname}</div>
                                    </div>
                            )
                        )
                    }
                </div>)
            }

        </div>
    )
}
export default AdminPanel;