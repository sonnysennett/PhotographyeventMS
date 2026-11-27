let time = 10;
let countdown;
function start() {
    countdown = setInterval(() => {
        document.getElementById("timer").innerHTML = time;
        time--;
        if (time<0){
            clearInterval(countdown);
            document.getElementById("timer").innerHTML="Time Over!";
        }
    },1000);
}