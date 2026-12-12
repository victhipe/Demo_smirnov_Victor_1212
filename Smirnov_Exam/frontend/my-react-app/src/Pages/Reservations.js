import { useState } from "react";

function Reservations({userid}){
    const [typeCar,setTypeCar] = useState('');
    const [classCar,setClassCar] = useState("");
    const [dateTimeReservation, setDateTimeReservation] = useState('');
    const [methodPay,setMethodPay] = useState('');
    const [deliveryCar,setDeliveryCar] = useState('');
    const [warn,setWarn] = useState('');
    async function reservationsHandle(){
        if(!typeCar || !classCar || !dateTimeReservation || !methodPay || !deliveryCar){
            return setWarn("Выберите все опции!")
        }
        const res = await fetch(`http://localhost:9000/reservation/${userid}`,{
            method: "POST",
            headers: {"content-type":'application/json'},
            body: JSON.stringify({typeCar , classCar , dateTimeReservation , methodPay , deliveryCar})
        })
        const data = await res.json();
        setWarn(data.message);
    }
    return(
        <div className="my_forms">
        
                       <h1>Формирование заявки</h1>
                       <div>
                        <h2>Выбор опций:</h2>
                        <h3>Выбор типа автомобиля</h3>
                        <select onChange={(e)=>setTypeCar(e.target.value)}>
                              <option value="">Выберите класс автомобиля</option>
                            <option value="Эконом">Эконом</option>
                             <option value="Комфорт">Комфорт</option>
                              <option value="Бизнес">Бизнес</option>
                        </select>
                         <h3>Выбор типа кузова:</h3>
                         <select onChange={(e)=>setClassCar(e.target.value)}>
                             <option value="">Выберите тип  кузова</option>
                            <option value="Cедан">Cедан</option>
                             <option value="Хэтчбек">Хэтчбек</option>
                              <option value="Минивэн">Минивэн</option>
                              <option value="Кроссовер">Кроссовер</option>
                        </select>
                         <h3 >Способ получения:</h3>
                        <select onChange={(e)=>setDeliveryCar(e.target.value)}>
                             <option value="">Выберите метод доставки</option>
                            <option value="Cамовывоз из пункта выдачи">Cамовывоз из пункта выдачи </option>
                            <option value="Доставка на дом ">Доставка на дом </option>
                        </select>
                        <h3>Выбор дата и времени брони</h3>
                        <input onChange={(e)=>setDateTimeReservation(e.target.value)} type="datetime-local" />
                       </div>
                       <h3>Метод оплаты:</h3>
                       <select onChange={(e)=>setMethodPay(e.target.value)}>
                        <option value="">Выберите метод оплаты</option>
                        <option value="СБП оплата">СБП оплата</option>
                        <option value="Безналичные">Безналичные</option>
                        <option value="Наличные">Наличные</option>
                       </select>
                       <div>
                        <h4>{warn}</h4>
                        <button onClick={()=>reservationsHandle()}>Оформить заявку</button>
                       </div>
        </div>
    )
}
export default Reservations;