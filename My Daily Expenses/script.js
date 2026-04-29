const API = "https://script.google.com/macros/s/AKfycbwnEbH183cUwIxonj9lWrkbJUn1WV6703JendCWriTUJeJgRrrP5Sp0fnmpLyBglAPt/exec";

/* -------- ADD EXPENSE -------- */
async function addExpense() {
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;

  if (!amount) return alert("Enter amount");

  await fetch(API, {
    method: "POST",
    body: JSON.stringify({
      type: "spend",
      category: category,
      amount: Number(amount)
    })
  });

  setTimeout(loadData, 500);
}

/* -------- ADD BALANCE -------- */
async function addBalance() {
  let amount = document.getElementById("addAmount").value;

  if (!amount) return alert("Enter amount");

  await fetch(API, {
    method: "POST",
    body: JSON.stringify({
      type: "add",
      category: "-",
      amount: Number(amount)
    })
  });

  setTimeout(loadData, 500);
}

/* -------- LOAD DATA -------- */
async function loadData() {
  try {
    let res = await fetch(API);
    let data = await res.json();

    document.getElementById("spent").innerText = data.spent || 0;
    document.getElementById("added").innerText = data.added || 0;
    document.getElementById("balance").innerText = data.balance || 0;

  } catch (err) {
    console.error(err);
  }
}

/* -------- THEME SWITCH -------- */
function setTheme(theme) {
  document.body.classList.remove("pink", "green", "blue");
  document.body.classList.add(theme);
  localStorage.setItem("theme", theme);
}

/* LOAD THEME */
window.onload = function () {
  loadData();

  let savedTheme = localStorage.getItem("theme") || "pink";
  document.body.classList.add(savedTheme);
};

/* -------- INIT -------- */
window.onload = function () {
  loadData();

  let savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.body.classList.add(savedTheme);
  }
};

/* OPEN HISTORY PAGE */
function openHistory() {
  window.location.href = "history.html";
}

/* GO BACK */
function goBack() {
  window.location.href = "index.html";
}

/* LOAD HISTORY ONLY */
async function loadHistoryOnly() {
  try {
    let res = await fetch(API);
    let data = await res.json();

    let historyDiv = document.getElementById("history");
    historyDiv.innerHTML = "";

    if (data.transactions && data.transactions.length > 0) {
      data.transactions.forEach(t => {
        let card = document.createElement("div");
        card.className = "card";

        let title = t.type === "add" ? "💰 Added" : t.category;
        let sign = t.type === "add" ? "+" : "-";
        let colorClass = t.type === "add" ? "income" : "expense";

        card.innerHTML = `
          <div class="card-left">
            <div>${title}</div>
            <small>${t.time}</small>
          </div>
          <div class="card-right ${colorClass}">
            ${sign}${t.amount}
          </div>
        `;

        historyDiv.appendChild(card);
      });
    } else {
      historyDiv.innerHTML = "<p>No transactions yet</p>";
    }

  } catch (err) {
    console.error(err);
  }
}

/*++++CATAGORY++++*/

function toggleOtherInput() {
  const select = document.getElementById("category");
  const otherInput = document.getElementById("otherCategory");

  if (select.value === "Others") {
    otherInput.style.display = "block";
  } else {
    otherInput.style.display = "none";
    otherInput.value = "";
  }
}