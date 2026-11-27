let count = 0;
let timer;
function start() {
    timer=setInterval(()=>{
        count++;
        document.getElementById("count").innerHTML=count;
    },3000);
}
const stop=()=>clearInterval(timer);
const reset=()=>{
    count=0;
    document.getElementById("count").innerHTML=count
}