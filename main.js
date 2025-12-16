// test
// alert('Hello')
//cibler les élement qui vont etre impliquer dans l'interractivité et les mettre dans des var
var compteur = document.getElementById("counter");
// console.log(compteur);
var btnIncrement = document.querySelector(".incr");
// console.log(btnIncrement)
var btnDecrement = document.querySelector(".decr");
// console.log(btnDecrement)

btnIncrement.addEventListener("click", function () {
  //   console.log(compteur.innerHTML);
  compteur.innerHTML++;
});

btnDecrement.addEventListener("click", function () {
  if (compteur.innerHTML > 0) compteur.innerHTML--;
});
// -------------------changement de couleur de la div----

// const container = document.querySelector(".container");
// console.log(div)
// container.addEventListener("mouseover", function () {
//     container.style.backgroundColor = "darkcyan";
// })
// container.addEventListener("mouseout", function () {
//      container.style.backgroundColor = "rgb(188, 222, 222)";
// })

// -----------------------rajouter des élements--------

const form = document.querySelector("form");
// console.log(form)
const input = document.getElementById("task");
// console.log(input)
const ul = document.querySelector("ul");
// console.log(ul)
//  désigner l'elt qui va subir l'evt
form.addEventListener("submit", function (e) {
  e.preventDefault(); //arrete de charger
  // console.log(e)
  const li = document.createElement("li");
    // console.log(input.value)
    // if (input.value !== "") 
  li.textContent = input.value;
    ul.appendChild(li);
    input.value =""
    
});
