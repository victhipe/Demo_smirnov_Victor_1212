import { useEffect, useState } from "react";

function MyCabinet({userid}){
    const [reservations,setReservations] = useState([]);
    const [reviews,setReviews] = useState([]);
    const [changeReview,setChangeReview] = useState({}) ;
   useEffect(()=>{
     fetch(`http://localhost:9000/reservationuser/${userid}`)
    .then(res=>res.json())
    .then(data=>setReservations(data))
   },[userid])
   useEffect(()=>{
    fetch(`http://localhost:9000/reviewsuser/${userid}`)
    .then(res=>res.json())
    .then(data=>setReviews(data))
   },[userid])
 async function handleReview(id){
    if(!changeReview){
        return alert("Введите отзыв!")
    }
    const review = changeReview[id];
    const res = await fetch(`http://localhost:9000/review/${id}`, {
        method: "POST",
        headers: {"content-type": 'application/json'},
        body: JSON.stringify({review,userid})
    })
    const data = await res.json();
    alert(data.message);
    setReservations(prev=>prev.map(x=>x._id === id ? {...x,reviewCheck: false}:x))
    setReviews(prev=>[...prev,{userid,review}])
 }
    return(
        <div className="cabinet_flex">
            <h1>Мой кабинет</h1>
            <h2>Мои заявки:</h2>
              {
                reservations.length === 0 ? (<div>
                    <h4>Нету отзывов</h4>
                </div>) : (<div >
                   {
                        reservations.map(
                            i => 
                            (
                                <div id={i._id} className="box">
                             <div>  Класс автомобиля: {i.typeCar}</div>
                                <div>  Тип кузова: {i.classCar}</div>
                                <div>  Способ получения: {i.typeCar}</div>
                                <div>  Способ оплаты: {i.typeCar}</div>
                                 <div>Время и дата: {new Date(i.dateTimeReservation).toLocaleDateString()}  {new Date(i.dateTimeReservation).toLocaleTimeString()}</div>
                                 {
                                    i.checkReview === true && i.status === 'Завершено' ? (<div>
                                        <input onChange={(e)=>setChangeReview(prev=>({...prev,[i._id]:e.target.value}))}/>

                                        <button onClick={()=>handleReview(i._id)}>Отправить отзыв</button>
                                    </div>) : i.checkReview === false ? (<div>Вы отправили отзыв на данную оказанную услугу</div>) : (<div> Дожидайтесь завершение услуги по аренде</div>)
                                 }
                                <div>Статус: {i.status} </div>
                                
                                    </div>
                            )
                        )
                    }
                </div>)
            }

            <h2>Мои отзывы:</h2>
            {
                reviews.length === 0 ? (<div>
                    <h4>Нету отзывов</h4>
                </div>) : (<div className="box">
                    {
                        reviews.map(
                            i => 
                            (
                                <div>
                                    {i.review}
                                    </div>
                            )
                        )
                    }
                </div>)
            }

        </div>
    )
}
export default MyCabinet;