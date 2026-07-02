// HERO BUTTON

const heroBtn = document.getElementById("heroBtn");

heroBtn.addEventListener("click", () => {

  alert("Qo‘ng‘irot tumanining katta saytiga xush kelibsiz!");

});


// COUNTER

let count1 = 0;
let count2 = 0;
let count3 = 0;

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");

const interval = setInterval(() => {

  if(count1 < 130){
    count1++;
    num1.innerHTML = count1 + "K+";
  }

  if(count2 < 45){
    count2++;
    num2.innerHTML = count2;
  }

  if(count3 < 70){
    count3++;
    num3.innerHTML = count3;
  }

  if(count1 == 130 && count2 == 45 && count3 == 70){
    clearInterval(interval);
  }

}, 40);


// CONTACT FORM

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Xabaringiz yuborildi!");

  form.reset();

});


// SCROLL EFFECT

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    navLinks.forEach(item => {
      item.style.color = "white";
    });

    link.style.color = "yellow";

  });

});


// GALLERY EFFECT

const images = document.querySelectorAll(".gallery-box img");

images.forEach(img => {

  img.addEventListener("mouseover", () => {

    img.style.filter = "brightness(70%)";

  });

  img.addEventListener("mouseout", () => {

    img.style.filter = "brightness(100%)";

  });

});