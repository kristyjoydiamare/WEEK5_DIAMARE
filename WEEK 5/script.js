let time = 60;
let interval;

function updateTimer(){

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    document.getElementById("timer").innerText =
        minutes + ":" + seconds;

    if(time <= 0){
        clearInterval(interval);
        interval = null;
    }

    time--;
}

function startTimer(){
    if(!interval){
        interval = setInterval(updateTimer, 1000);
    }
}

function pauseTimer(){
    clearInterval(interval);
    interval = null;
}

function stopTimer(){
    clearInterval(interval);
    interval = null;
    time = 60;                
    document.getElementById("timer").innerText = "01:00"; 
}