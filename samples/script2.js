
function show(){
    document.getElementById("result").innerHTML="Please wait...";
    setTimeout(()=>{
        document.getElementById("result").innerHTML="Welcome Students!";
    },3000);
}