var timeText= document.querySelector('.container h2')
var timeStatus = document.querySelector('#time-status')
var dateText= document.querySelector('#date-text')
var dayText= document.querySelector('#day-text')
var icon= document.querySelector('#icon')

var allDays =['Sunday','Monday','Tuesday','Wndnesday','thursday','Friday'] 

let dateTemObj = new Date()
let day = dateTemObj.getDate()
let month = dateTemObj.getMonth()+1
let year= dateTemObj.getFullYear()

day= day < 10 ? `0${day}`: day
month = month <10 ? `0${month}`:month
year = year <10 ? `0${year}`:year

let dateStr = `${day}-${month}-${year}`

dateText.innerHTML=dateStr
dayText.innerHTML=allDays[dateTemObj.getDay()]
function getCurrentTime(){
    let dateObj=new Date()
    let hour=dateObj.getHours()
    let mints=dateObj.getMinutes()
    let seconds=dateObj.getSeconds()

    if(hour >=0 && hour < 12){
      icon.setAttribute('class','ri-sun-foggy-fill')
    }
    else if( hour >= 12 && hour<18){
      icon.setAttribute('class','ri-sun-fill')
    }
    else if(hour >= 18 && hour <23){
      icon.setAttribute('class','ri-moon-foggy-fill')
    }

    let timeStatusText = hour<12 ? "AM" : "PM"
    hour = hour >12 ? hour - 12: hour
    timeStatus.innerHTML = timeStatusText

    hour=hour<10?`0${hour}`:hour
    mints=mints<10?`0${mints}`:mints
    seconds=seconds<10?`0${seconds}`:seconds

    let completeTime=`${hour}:${mints}:${seconds}`

    timeText.innerHTML=completeTime
}


setInterval(()=>{
  getCurrentTime();
},1000);
