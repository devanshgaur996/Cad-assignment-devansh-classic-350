function learnMore(){
alert("The Royal Enfield Classic 350 blends heritage design with modern engineering.");
}

function submitForm(){
alert("Thank you! Your test ride request has been submitted.");
return false;
}
function learnMore(){
alert("Royal Enfield Classic 350 – Built for pure motorcycling.");
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(){

slides.forEach((slide)=>{
slide.classList.remove("active");
});

index++;

if(index >= slides.length){
index = 0;
}

slides[index].classList.add("active");

}

setInterval(showSlide,3000);