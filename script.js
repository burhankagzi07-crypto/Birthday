function playStory(){

const lines = document.querySelectorAll("#storyText .line");
const image = document.getElementById("finalImage");
const textContainer = document.getElementById("storyText");

let delay = 0;

/* SHOW LINES ONE BY ONE */
lines.forEach((line)=>{
setTimeout(()=>{
line.classList.add("show");
window.scrollBy({ top: 50, behavior: "smooth" });
}, delay);

delay += 1200;
});

/* FADE OUT TEXT */
setTimeout(()=>{
textContainer.style.opacity = "0";
textContainer.style.transition = "opacity 1s ease";
}, delay + 1000);

/* SHOW IMAGE */
setTimeout(()=>{
textContainer.style.display = "none";
image.classList.remove("hidden");
image.classList.add("show");
}, delay + 2000);

}


// function nextPage(page){
// document.querySelectorAll("section").forEach(s=>s.style.display="none");
// document.getElementById("page"+page).style.display="flex";
// }

// function nextPage(page){
// document.querySelectorAll("section").forEach(s=>{
// s.classList.remove("active");
// });

// let next = document.getElementById("page"+page);
// next.classList.add("active");
// window.scrollTo({ top: 0, behavior: "smooth" });
// if(page === 6){
// startParticles();
// restartFinalAnimation();
// }
// }

function nextPage(page){

document.querySelectorAll("section").forEach(s=>{
s.classList.remove("active");
});

let next = document.getElementById("page"+page);
next.classList.add("active");

window.scrollTo({ top: 0, behavior: "smooth" });

if(page === 6){
startParticles();
playStory();   // 👈 ADD THIS

if(typeof playStory === "function"){
playStory();
}

let music = document.getElementById("bgMusic");
if(music){
music.currentTime = 0;
music.play();
}
}


}


// function nextPage(...args: [page: any]) {

//     document.querySelectorAll("section").forEach(s => {
//         s.style.display = "none";
//     });

//     const current = document.getElementById("page" + page);
//     current.style.display = "flex";

//     if (page === 6) {
//         typeMessage();
//     }

// }




// function prevPage(page){
// document.querySelectorAll("section").forEach(s=>s.style.display="none");
// document.getElementById("page"+page).style.display="flex";
// }

function prevPage(page){

document.querySelectorAll("section").forEach(s=>{
s.classList.remove("active");
});

document.getElementById("page"+page).classList.add("active");
window.scrollTo({ top: 0, behavior: "smooth" });
}

// function nextPage(page){
// document.querySelectorAll("section").forEach(s=>s.style.display="none");
// document.getElementById("page"+page).style.display="flex";

// if(page === 6){
// startHearts();
// }
// }

// function nextPage(page){
// document.querySelectorAll("section").forEach(s=>s.style.display="none");
// document.getElementById("page"+page).style.display="flex";

// if(page === 6){
// startParticles();
// }
// }

// function startHearts(){

// const container = document.getElementById("hearts");

// setInterval(() => {

// let heart = document.createElement("div");
// heart.classList.add("heart");
// heart.innerHTML = "❤️";

// heart.style.left = Math.random() * 100 + "vw";
// heart.style.fontSize = (Math.random() * 20 + 15) + "px";
// heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

// container.appendChild(heart);

// setTimeout(() => {
// heart.remove();
// }, 5000);

// }, 200);
// }

// function nextPage(page){
// document.querySelectorAll("section").forEach(s=>{
// s.style.display="none";
// s.classList.remove("active");
// });

// let next = document.getElementById("page"+page);
// next.style.display="flex";

// setTimeout(()=>{
// next.classList.add("active");
// },50);

// if(page === 6){
// startParticles();
// }
// }

function startParticles(){

const container = document.getElementById("particles");

setInterval(()=>{

let p = document.createElement("div");
p.classList.add("particle");

p.style.left = Math.random()*100 + "vw";
p.style.animationDuration = (Math.random()*4 + 3) + "s";

container.appendChild(p);

setTimeout(()=>p.remove(),7000);

},300);

}

/* COUNTER */


const startDate = new Date(2025, 2, 27, 0, 0, 0); 
// Year, Month(0=Jan), Day, Hour, Min, Sec

function updateCounter(){

let now = new Date();
let diff = now - startDate;

let days = Math.floor(diff / (1000 * 60 * 60 * 24));

let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

let minutes = Math.floor((diff / (1000 * 60)) % 60);

let seconds = Math.floor((diff / 1000) % 60);

document.getElementById("counter").innerHTML =
days + " Days<br>" +
hours + " Hours<br>" +
minutes + " Minutes<br>" +
seconds + " Seconds ❤️ Together";

}

updateCounter();
setInterval(updateCounter, 1000);

function restartFinalAnimation(){

let elements = document.querySelectorAll("#page6 .fade");

elements.forEach(el=>{
el.style.animation = "none";
el.offsetHeight; // force reflow
el.style.animation = "";
});
}

