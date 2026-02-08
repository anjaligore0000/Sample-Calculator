const display = document.getElementById("display");
const historyEl = document.getElementById("history");


let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
renderHistory();


function appendValue(value) {
  if (value === ".") {
    const parts = display.value.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) return;
  }
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}


function calculate() {
  try {
    const result = eval(display.value);

    if (display.value) {
      const entry = `${display.value} = ${result}`;
      history.unshift(entry);
      if (history.length > 10) history.pop(); 
      localStorage.setItem("calcHistory", JSON.stringify(history));
      renderHistory();
    }

    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}


function renderHistory() {
  historyEl.innerHTML = "";
  history.forEach(item => {
    const div = document.createElement("div");
    div.textContent = item;
    historyEl.appendChild(div);
  });
}


function clearHistory() {
  history = [];
  localStorage.removeItem("calcHistory");
  renderHistory();
}

document.addEventListener("keydown", (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'c' || e.key === 'C') {
    clearDisplay();
  }
});
