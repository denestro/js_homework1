const user = prompt ("Введите цвет")
const colors = document.body.style.backgroundColor = user

if (colors === user)  {
    document.querySelector("h1").innerText = "Фон изменён на: " + user
} else {
    alert("Ошибка! Введите корректный цвет")
}











