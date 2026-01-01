const main1 = document.querySelector(".main");
const container1 = document.querySelector(".container");
const hoursEl = document.querySelector("#seconds");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");

let hours = 0;
let minutes = 0;
let seconds = 0;
let intervalId = null;

function updateDispaly(){
hoursEl.textContent =  String(hours).padStart(2,'0');
minutesEl.textContent =  String(minutes).padStart(2,'0');
secondsEl.textContent =  String(seconds).padStart(2,'0');
}


function startTimer(){
    intervalId= setInterval(() => {
        seconds++;
        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        if(minutes === 60){
            minutes = 0;
            hours++;
        }
        updateDispaly();

    }, 1000);
}

startBtn.addEventListener("click", () =>{
    if(intervalId === null){
        startTimer();
        startBtn.textContent = "Restart";
    }else{
        clearInterval(intervalId);
        intervalId = null;
        startBtn.textContent = "Start";
    }

});


pauseBtn.addEventListener("click", () => {
    if (intervalId !== null) {
        
        clearInterval(intervalId);
        intervalId = null;
        pauseBtn.textContent = "Resume";
    } else {
        
        startTimer();
        pauseBtn.textContent = "Pause";
    }
});
