import { PREP_TIME } from './js/menu.js';

const form = document.querySelector(".form");
form.addEventListener("submit", handleSubmit);
const orderLogList = document.querySelector(".order-log");

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
};


function addOrderRow(drinkName) {
  const element = document.createElement("li");
  element.classList.add("row-pending");
  element.textContent = `⏳ ${drinkName} у роботі...`;
  orderLogList.append(element);
  return element;
}

function handleSubmit(event) {
  event.preventDefault();
  const formData = new FormData(form);
  const drinkName = formData.get("drink");
  const stateInput = formData.get("state");
  const row = addOrderRow(drinkName);

  makeOrder(PREP_TIME[drinkName], stateInput === "fulfilled")
    .then(delay => {
      row.classList.replace("row-pending", "row-ok");
      row.textContent = `✅ ${drinkName} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.replace("pow-pending","row-err");
      row.textContent = `❌ ${drinkName} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      const time = new Date().toLocaleTimeString("uk-UA");
      row.textContent += ` · ${time}.`
    });
}





