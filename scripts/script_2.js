const user = prompt("Введите цвет светофора")
const redLight = document.querySelector(".red");
const yellowLight = document.querySelector(".yellow");
const greenLight = document.querySelector(".green");
const h1 = document.querySelector(".title");

redLight.style.backgroundColor = "black";
yellowLight.style.backgroundColor = "black";
greenLight.style.backgroundColor = "black";

if(user === "красный") {
    redLight.style.backgroundColor = "red";
    h1.innerText = "STOP";
} else if(user === "желтый") {
    yellowLight.style.backgroundColor = "yellow";
    h1.innerText = "WAIT";
} else if(user === "зеленый") {
    greenLight.style.backgroundColor = "green";
    h1.innerText = "GO";
} else {
    h1.innerText = "Ошибка! Введите корректный цвет";
}