// Typing Animation

const text = [
    "IT Undergraduate",
    "Java Developer",
    "Web Development Enthusiast",
    "Future Software Engineer"
];

let index = 0;
let charIndex = 0;
let currentText = "";

const typing = document.getElementById("typing");


function typeEffect(){

    if(charIndex < text[index].length){

        currentText += text[index].charAt(charIndex);

        typing.textContent = currentText;

        charIndex++;

        setTimeout(typeEffect,100);

    }

    else{

        setTimeout(eraseEffect,1500);

    }

}



function eraseEffect(){

    if(charIndex > 0){

        currentText = currentText.slice(0,-1);

        typing.textContent = currentText;

        charIndex--;

        setTimeout(eraseEffect,50);

    }

    else{

        index++;

        if(index >= text.length){

            index = 0;

        }

        setTimeout(typeEffect,500);

    }

}


typeEffect();





// Dark Mode


const themeBtn = document.getElementById("theme-toggle");


if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    if(themeBtn){
        themeBtn.innerHTML="🌙";
    }

}


if(themeBtn){

themeBtn.addEventListener("click", ()=>{


    document.body.classList.toggle("light-mode");


    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML="🌙";

    }

    else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML="☀️";

    }


});

}



// Scroll Animation


const sections = document.querySelectorAll(".section");


const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";


        }


    });


});



sections.forEach(section=>{


    section.style.opacity="0";

    section.style.transform="translateY(50px)";

    section.style.transition="1s";


    observer.observe(section);


});