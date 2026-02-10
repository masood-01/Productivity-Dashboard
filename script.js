
function openFeatures(){
 var allElems = document.querySelectorAll(".elem")
 var FullElemPage = document.querySelectorAll(".fullElem")
 var FullElemPageBackBtn = document.querySelectorAll(".fullElem .back")
//  console.log(allElems);
// allElems.forEach(function(){
    // console.log("heloo")
    allElems.forEach(function(elem){ //fullelem page ko target kra hai 
    // console.log(elem);
    elem.addEventListener('click',function(){
        // console.log("hello");
        // console.log(elem.id);
        // console.log(document.querySelectorAll('.fullElem')[elem.id].style.display = 'block');
        FullElemPage[elem.id].style.display = 'block'
    })
})

FullElemPageBackBtn.forEach(function(back){//back button target kra hai 
    // console.log("helloji");
    // console.log(back);
    back.addEventListener('click',function(){
        // console.log(back.id);
        console.log();
              FullElemPage[back.id].style.display = 'none'//uper ka hi likhan hai jo tha allfullelem wali display block wali phele close krene pe vhi aa jaye 
    })
})
 }
openFeatures()


// localStorage.clear();
function todoList(){
var currentTask=[]//global variable type
// console.log(currentTask);
// var allTaskList = localStorage.getItem('allTaskList')
// var abc = localStorage.getItem('currentTask')
if(localStorage.getItem('currentTask')){
// console.log('task list is full');
currentTask = JSON.parse(localStorage.getItem('currentTask'))//ye krne se data nhi jayega 
}else{
    // console.log("hello");  
    // localStorage.setItem('currentTask',currentTask)
    console.log('task list is empty');
    
}



function renderTask(){
localStorage.setItem("currentTask",JSON.stringify(currentTask))
let allTask = document.querySelector('.allTask')
let sum = ' '
currentTask.forEach(function(elem,idx){
    // sum += 'hello' 
    sum += ` <div class="task">
              <h5>${elem.task}<span class = ${elem.imp}>imp</span></h5>
              <button id = ${idx}>Mark as Completed</button>
                </div>`
    // console.log("hello");
// console.log(elem.detail);
})
    // console.log(sum);
    allTask.innerHTML = sum//jitne baar data chala hai utne baar aad hua hai 3 baar chala n cuurrrent task
  localStorage.setItem("currentTask",JSON.stringify(currentTask))
  var markCompletedBtn = document.querySelectorAll('.task button')
// console.log(markCompletedBtn);
markCompletedBtn.forEach(function(btn){
// console.log("hello");
btn.addEventListener('click',function(){
// console.log("helloguys");
// console.log(currentTask[btn.id]);
currentTask.splice(btn.id,1)//yha btn pe click krne pe element delte hoge 1 likha hai means ji btn aap click kroge uske aage ka ek element gyb hjayega
renderTask()
// location.reload()//ye lgane se markas completed click krne pe delete ho rha hai 
})
})

}
    renderTask()
 

let form =  document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailsInput = document.querySelector('.addTask form textarea')
let taskCheckbox = document.querySelector('.addTask form #check')



// console.log(form)
form.addEventListener('submit',function(e){
    e.preventDefault()//defoult behaviour hone se (page reload krne se rokh de rha hai )rokh de rha hai happen hone se 
// console.log("hello");
// console.log(taskInput,taskDetailsInput);
console.log(taskInput.value);
console.log(taskDetailsInput.value);
console.log(taskCheckbox.checked);

currentTask.push({
    task:taskInput.value,
    detail:taskDetailsInput.value,
    imp:taskCheckbox.checked
})//aray ke andr jud ja rha hai ek or data 
// console.log(currentTask);
// localStorage.setItem("currentTask",currentTask)//current task se local storage me object aa rha hai but object ke form nhin rkhskkte hai
renderTask()
taskInput.value = ''
taskDetailsInput.value=''
taskCheckbox.checked = false
// renderTask()
//  location.reload()//page reload hojayega jaise click krega 
})

}
todoList();


function dailyPlanner(){
 var dayPlanData= JSON.parse(localStorage.getItem('dayPlanData'))||{}//string ke from obejct bn ajye 
 var dayPlanner = document.querySelector('.day-planner')

var hours = Array.from({length:18},(elem,idx) => `${6+idx}:00 - ${7+idx}:00`)//array.from create kr rhe hai array ko or 18 length hai arrow function kause kr rhe hai
// var dayPlannerInput = document.querySelectorAll('.day-planner input')
var wholeDaySum = ''
hours.forEach(function(elem,idx){

    var savedData =(dayPlanData[idx] || '');
    // wholeDaySum += "hello"
    // wholeDaySum += elem
    wholeDaySum += `<div class="day-planner-time">
                <p>${elem}</p>
                <input id = ${idx} type="text" placeholder="..." value=${savedData}>
            </div>`
})
// console.log(wholeDaySum);
// var dayPlanData= JSON.parse(localStorage.getItem('dayPlanData'))||{}//string ke from obejct bn ajye 
// console.log(dayPlanData);

// var dayPlanner = document.querySelector('.day-planner')
dayPlanner.innerHTML = wholeDaySum

// console.log(idx);

// console.log(hours);//18 element ka array milega 

var dayPlannerInput = document.querySelectorAll('.day-planner input')
// console.log(dayPlannerInput);
dayPlannerInput.forEach(function(elem){
// console.log(elem);
// console.log(elem.value);
elem.addEventListener('input',function(){//kich likhoge tb time ke niche to print hoga 
    console.log("hello");
    dayPlanData[elem.id]=elem.value;
    // console.log(dayPlanData);
    // localStorage.setItem('dayPlanData',dayPlanData) object ko save nhi kr skte hai isliye JSON ka use krna padega 
    localStorage.setItem('dayPlanData',JSON.stringify(dayPlanData))
})
})
}
dailyPlanner()

async function motivationalQuote(){
var motivationQuoteContent = document.querySelector('.motivation-2 h1')
var motivationAuthor = document.querySelector('.motivation-3 h2')
try {
    let response = await fetch('https://dummyjson.com/quotes/random');
    let data = await response.json(); 
    motivationQuoteContent.innerHTML = data.quote
    motivationAuthor.innerHTML = data.author
} catch(error) {
    console.log('Error fetching quote:', error)
}
}
motivationalQuote()



function pomodoroTimer(){

let timer = document.querySelector('.pomo-timer h1')
var startBtn = document.querySelector('.pomo-timer .start-timer')
var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
var resetBtn = document.querySelector('.pomo-timer .reset-timer')

var session = document.querySelector('.pomodoro-fullpage .session')
var isWorkSession = true;

let timerInterval = null;//value store krke rakhega 
var totalSecond = 25*60//1500
// console.log(totalSecond);
function updateTimer(){
    // console.log("hello");
    let minutes = Math.floor(totalSecond/60);//25
    let seconds = totalSecond%60;//0
    // console.log(seconds);
    // console.log(minutes);
    // console.log(minutes,seconds);
    timer.innerHTML = `${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')}`; //screen pe time change hota hai 
}
// updateTimer();
// setInterval(()=>{
// totalSecond--;
// updateTimer()
// },1000)

function startTimer(){
        clearInterval(timerInterval)//ye lganae se aap do baaar startclick kr rhe ho to bhifast na jay 
        if(isWorkSession){
   timerInterval= setInterval(function(){
    if(totalSecond>0){//negative nhi jane dega 
        totalSecond--;
     updateTimer()
}else{
    isWorkSession  = false
    clearInterval(timerInterval)
    timer.innerHTML = '05:00'//jaese hi time khtm ho vese hi 5 pe rukhe or ek baar 5 second hone 25 ke baad rukhega 
    session.innerHTML = 'Take a Break'
    session.style.backgroundColor='var(--blue)'  
    totalSecond =5*60
}
    },1000)
}else{  
    // totalSecond =5*60
   timerInterval= setInterval(function(){
    if(totalSecond>0){//negative nhi jane dega 
        totalSecond--;
     updateTimer()
}else{
    isWorkSession  = true
    clearInterval(timerInterval)
    timer.innerHTML = '25:00'//time 5second khtam hone ke baad 25second pe aay
    session.innerHTML = 'work session'
    session.style.backgroundColor='var(--green)'
    totalSecond =25*60
}
    },1000)
}
}

function pauseTimer(){
    clearInterval(timerInterval)
    totalSecond = 25*60
}

function resetTimer(){
    clearInterval(timerInterval)
    updateTimer()
}

startBtn.addEventListener('click',startTimer)
pauseBtn.addEventListener('click',pauseTimer)
resetBtn.addEventListener('click',resetTimer)
}
pomodoroTimer()

function weatherfunctionality(){
var header1Time = document.querySelector('.header1 h1')
var header1Date = document.querySelector('.header1 h2')
var header2Temp = document.querySelector('.header2 h2')
var header2Condition = document.querySelector('.header2 h4')
var precipatation= document.querySelector('.header2 .precipatation')
var humidity= document.querySelector('.header2 .humidity')
var wind= document.querySelector('.header2 .wind')


var city='Betul'
const apiKey = "9e1ab99e7c8f438eb03180547252612";

var data = null
async function weatherAPICall() {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
  );
  const data = await response.json();
  console.log(data.current.temp_c);
  
//   console.log(response);
// console.log(data);
header2Temp.innerHTML=`${data.current.temp_c}°C`
header2Condition.innerHTML = `${data.current.condition.text}`
wind.innerHTML = `wind: ${data.current.wind_kph}km/h`
humidity.innerHTML = `Humidity: ${data.current.humidity}%`
precipatation.innerHTML = `Heat index: ${data.current.heatindex_c}%`
}

weatherAPICall();

// var date = null
function timeDate(){
    const totalDaysOfWeek = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
    var date = new Date()
    var daysOfWeek = totalDaysOfWeek[date.getDay()]

    const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
    // console.log(date);
    // console.log(date.getTime());
    // console.log(date.getMinutes());
    // console.log=totalDaysOfWeek[date.getDay()];
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var tarik = date.getDate();
    var month = months[date.getMonth()];
     var year= date.getFullYear();
  

    header1Date.innerHTML = '20 April, 2025'
    header1Date.innerHTML = `${tarik} ${month}, ${year}`
    
    header1Time.innerHTML = `${daysOfWeek}},${hours}:${minutes} pm`
    if(hours>12){
        // header1Time.innerHTML = `${daysOfWeek},${hours-12}:${minutes}:${seconds} PM`
         header1Time.innerHTML = `${String(daysOfWeek).padStart('2','0')},${hours}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`
    }else{
        header1Time.innerHTML = `${String(daysOfWeek).padStart('2','0')},${hours}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} AM`
    }
    
}
setInterval(()=>{
timeDate()
})
}
weatherfunctionality()


// var rootElement = document.documentElement
// // console.log(rootElement);
// rootElement.style.setProperty('--pri','red')//poori text red ho jayega 
// rootElement.style.setProperty('--sec','lightblue')//poori text red ho jayega 
function changeTheme(){
var theme = document.querySelector('.theme')
var rootElement = document.documentElement
var flag=0;
theme.addEventListener('click',function(){
    // console.log("hello");
    // --pri:#F8F4E1;
    // --sec:#4E1F00;
    // --tri1:#FEBA17;
    // --tri2:#74512D;
    if(flag==0){
    rootElement.style.setProperty('--pri','#b27410ff')
    rootElement.style.setProperty('--sec','#222831')
    rootElement.style.setProperty('--tri1','#948979')
    rootElement.style.setProperty('--tri2','#393E46')  
    flag=1;
    }else if(flag==1){
    rootElement.style.setProperty('--pri','#000000')
    rootElement.style.setProperty('--sec','#1DCD9F')
    rootElement.style.setProperty('--tri1','#222222')
    rootElement.style.setProperty('--tri2','#269976')    
    flag=2;
    }else if(flag==2){
    rootElement.style.setProperty('--pri','#F8F4E1')
    rootElement.style.setProperty('--sec','#4E1F00')
    rootElement.style.setProperty('--tri1','#FEBA17')
    rootElement.style.setProperty('--tri2','#74512D')  
    flag=0;
    }
})
}
changeTheme()