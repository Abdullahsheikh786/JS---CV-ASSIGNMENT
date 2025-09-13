let img = document.getElementById("myImg");
let btnImg = document.getElementById("btnImg");

btnImg.onclick = function () {
    if (img.style.display === "none") {
        img.style.display = "block";
        btnImg.innerText = "Hide Photo";
    } else {
        img.style.display = "none";
        btnImg.innerText = "Show My Photo";
    }
}



let intro = document.getElementById("intro");
let btnIntro = document.getElementById("btnIntro");

btnIntro.onclick = function () {
    if(intro.style.height === "70px") {
        intro.style.height = "auto";
        btnIntro.innerText = "Show less";
    } else {
        intro.style.height = "70px";
        btnIntro.innerText = "Show more";
    }
}


let form = document.getElementById("contactForm");

form.onsubmit = function () {
     let name = document.getElementById("name").value;
     let email = document.getElementById("email").value;

    if ( email === "" || name === "" ) {
        alert("PLEASE FILL THE REQUIRED FIELDS!");
    } 
     else {
        alert("Submit successful!\nName: " + name + "\nEmail: " + email);
    }
}




