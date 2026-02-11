const timer=document.getElementById("timer")
const startTimer=document.getElementById("startTimer")
const stopTimer=document.getElementById("stopTimer")
const resetTimer=document.getElementById("resetTimer")


let timeleft=1500;
let interval;

const updateTimer = ()=>{
    const minutes=Math.floor(timeleft/60);
    const seconds=timeleft % 60;
    
    timer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
} 

const start=()=>{
    interval=setInterval(()=>{
        timeleft--;
        updateTimer();
        if(timeleft === 0){
            clearInterval(interval)
            alert(`time's up`)
            timeleft = 1500;
            updateTimer
        }
    },
    1000)
}

const stop = ()=> clearInterval(interval)

const reset=()=>{
    clearInterval(interval)
    timeleft=1500;
    updateTimer()
}

startTimer.addEventListener("click", start)
stopTimer.addEventListener("click", stop)
resetTimer.addEventListener("click", reset)

