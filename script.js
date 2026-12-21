document.querySelector("html").classList.add("js");
let header = document.querySelector("header");
function updateHeader(){
    if (window.scrollY > 60){
        header.classList.add("scrolled");
    } else{
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateHeader);
updateHeader();

let menuButton = document.querySelector(".menu-button");
function toggleMenu(){
    header.classList.toggle("open");
    if (header.classList.contains("open")){
        menuButton.textContent = "CLOSE";
    } else{
        menuButton.textContent = "MENU";
    }
}
menuButton.addEventListener("click", toggleMenu);

let fadeItems = document.querySelectorAll(".fade");
function showOnScroll(){
    for (let i = 0; i < fadeItems.length; i++){
        let top = fadeItems[i].getBoundingClientRect().top;
        if (top < window.innerHeight * 0.9){
            fadeItems[i].classList.add("visible");
        }
    }
}

window.addEventListener("scroll", showOnScroll);
showOnScroll();

let checkboxes = document.querySelectorAll(".checklist input");
let progressBar = document.getElementById("progress-bar");
let checklistStatus = document.getElementById("checklist-status");

function updateChecklist(){
    let done = 0;

    for (let i = 0; i < checkboxes.length; i++){
        let item = checkboxes[i].closest("li");
        if (checkboxes[i].checked){
            done = done + 1;
            item.classList.add("done");
        } else{
            item.classList.remove("done");
        }
    }
    progressBar.style.width = (done / checkboxes.length)* 100 + "%";

    if (done === checkboxes.length){
        checklistStatus.textContent = "All " + done + " tasks done. You're ready to go!";
    } else{
        checklistStatus.textContent = done + " of " + checkboxes.length + " tasks done";
    }
}

for (let i = 0; i < checkboxes.length; i++){
    checkboxes[i].addEventListener("change", updateChecklist);
}


let budgetInputs = document.querySelectorAll(".budget-input");
let nyuEstimate = 26438 / 2;
function dollars(number){
    return "$" + Math.round(number).toLocaleString("en-US");
}
function getNumber(id){
    let value = Number(document.getElementById(id).value);
    if (value > 0){
        return value
    }
    return 0;
}

function calculateBudget(){
    let rent = getNumber("rent");
    let food = getNumber("food");
    let monthly = rent + food + getNumber("transport") + getNumber("personal") + getNumber("fun");
    let months = Number(document.getElementById("months").value);
    let semester = monthly * months + getNumber("oneoff");

    document.getElementById("monthly-total").textContent = dollars(monthly);
    document.getElementById("semester-total").textContent = dollars(semester);

    let foodAndRent = (rent + food) * months;
    let difference = foodAndRent - nyuEstimate;
    let aboveOrBelow = "above";
    if (difference < 0){
        aboveOrBelow = "below"
    }
    document.getElementById("benchmark-text").textContent = "Your rent and food come to " + dollars(foodAndRent) + " for the semester, " + dollars(Math.abs(difference)) + " " + aboveOrBelow + " NYU's estimate of about " + dollars(nyuEstimate) + ".";
}

if (budgetInputs.length > 0){
    for (let i = 0; i < budgetInputs.length; i++){
        budgetInputs[i].addEventListener("input", calculateBudget);
    }
    calculateBudget();
}
