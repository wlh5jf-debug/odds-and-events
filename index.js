const state = {
 bank: [],
 odds: [],
 evens: [],
}


function addNumber(number) {
  state.bank.push(parseInt(number))
  render()
}


function numberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
    <label>
      Add a number to the bank:
      <input name="number" />
    </label>
    <button>Add</button>
    <button id="sort1">Sort 1</button>
    <button id="sortAll">Sort All</button>
    `

$form.addEventListener("submit", (event) => {
    event.preventDefault();

  const data = new FormData($form)
  const count = data.get("number")
  addNumber(Number(count));
 })

   $form.querySelector("#sort1").addEventListener("click", sortNumber);
  $form.querySelector("#sortAll").addEventListener("click", sortAll);


return $form

}

function sortNumber(){
    if (state.bank.length === 0) return;
    const num = state.bank.shift();
  if (num % 2 === 0) {
    state.evens.push(num);
  } else {
    state.odds.push(num);
  }
  
  render();
}

function sortAll() {
  while (state.bank.length > 0) {
    sortNumber();
  }}

function render (){
   const $app = document.querySelector("#app");
  $app.innerHTML = `
  <h1>Odds and Events</h1>
  <numberForm></numberForm>
  <h2>Bank</h2>
   <p class="box">${state.bank}</p>
  <h2>Odds</h2>
  <p class="box">${state.odds}</p>
  <h2>Evens</h2>
  <p class="box">${state.evens}</p>
  `

   $app.querySelector("numberForm").replaceWith(numberForm());

}

render()