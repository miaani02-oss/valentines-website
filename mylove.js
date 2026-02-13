const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const text = document.querySelector("#text");
const gif = document.querySelector("#gif");
let count = 2;

// changes for when NO button is clicked
no.addEventListener("click", () => {
  if (count == 2) {
    text.innerHTML = "Surely that was a mistake.... right?";
    yes.style.height = "65%";
    yes.style.width = "60%";
    no.style.width = "30%";
    count++;
  } else if (count == 3) {
    text.innerHTML = "LOL I know ur messing with me...";
    yes.style.height = "70%";
    yes.style.width = "70%";
    no.style.width = "20%";
    count++;
  } else if (count == 4) {  
    text.innerHTML = "Bro...";
    yes.style.height = "80%";
    yes.style.width = "80%";
    no.style.fontSize = "4vh";
    no.style.width = "10%";
    count++;
  } else if (count == 5) {
    text.innerHTML = "Come on now...";
    yes.style.height = "90%";
    yes.style.width = "96%";
    no.style.display = "none";
  }
});

// changes for when YES button is clicked
yes.addEventListener("click", () => {
  text.innerHTML = "Yeah, I knew you'd say yes! 😘";
  no.style.display = "none";
  yes.style.display = "none";
  gif.src = "./snoopy.gif";
});