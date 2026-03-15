const launchDate = new Date("Jan 1, 2027 00:00:00").getTime();

const timer = setInterval(function(){

const now = new Date().getTime();
const distance = launchDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
const seconds = Math.floor((distance % (1000*60)) / 1000);

document.getElementById("countdown").innerHTML =
days + " DAYS " + hours + " HOURS " + minutes + " MIN " + seconds + " SEC";

if(distance < 0){
clearInterval(timer);
document.getElementById("countdown").innerHTML = "DROP LIVE";
}

},1000);