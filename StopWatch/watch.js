
let timerdisplay=document.getElementById('time-display');
let startbtn=document.getElementById("start-btn");
let stopbtn=document.getElementById("stop-btn");
let resetbtn=document.getElementById("reset-btn");

let milisecs=0;
let sec=0;
let mints=0;

let timerId=null;



startbtn.addEventListener('click',()=>{
    if(timerId!=null){
        clearInterval(timerId)
    }
    timerId=setInterval(StartTimer,10)
    console.log(timerId)
})

stopbtn.addEventListener('click',()=>{
    clearInterval(timerId)
})

resetbtn.addEventListener('click',()=>{
    clearInterval(timerId)
    milisecs = 0;
    sec = 0;
    mints = 0;
    timerdisplay.innerHTML="00 : 00 : 00" 
})

function StartTimer()
{
    milisecs++;
    if(milisecs==100)
    {
        milisecs=0;
        sec++;
        if(sec==60)
        {
            sec=0;
            mints++;
        }
    }
    let msecstring=milisecs < 10 ? `0${milisecs}`:milisecs;
    let secstring=sec < 10 ? `0${sec}`:sec;
    let mintsstring=mints < 10 ? `0${mints}`:mints;

    timerdisplay.innerHTML=`${mintsstring} : ${secstring} : ${msecstring}`
    
}