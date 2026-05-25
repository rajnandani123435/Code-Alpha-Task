const display = document.getElementById("display");

/* ------------------------
   BASIC INPUT FUNCTIONS
-------------------------*/

// Add value to display
function appendValue(value) {
  display.value += value;
}

// Clear everything (AC)
function clearAll() {
  display.value = "";
}

// Clear last character (CE / Backspace)
function clearEntry() {
  display.value = display.value.slice(0, -1);
}

// Backspace (same as CE)
function backspace() {
  display.value = display.value.slice(0, -1);
}

/* ------------------------
   CALCULATION
-------------------------*/

function calculateResult() {
  try {
    let expression = display.value;
    let result = eval(expression);

    display.value = expression + " = " + result;
  } catch {
    display.value = "Error";
  }
}

/* ------------------------
   SIGN TOGGLE (+/-)
-------------------------*/

function toggleSign() {
  if (display.value) {
    if (display.value.startsWith("-")) {
      display.value = display.value.substring(1);
    } else {
      display.value = "-" + display.value;
    }
  }
}

/* ------------------------
   KEYBOARD SUPPORT
-------------------------*/

document.addEventListener("keydown", (event) => {
  const key = event.key;

  // numbers + operators
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    appendValue(key);
  }

  if (key === "Enter") {
    calculateResult();
  }

  if (key === "Backspace") {
    clearEntry();
  }

  if (key === "Escape") {
    clearAll();
  }
});