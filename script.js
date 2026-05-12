let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let currentFilter = "all";

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;
  const date = document.getElementById("date").value;

  if (text === "" || amount === 0 || date === "") {
    alert("Please fill all fields");
    return;
  }

  const transaction = {
    id: Date.now(),
    text,
    amount,
    category,
    type,
    date
  };

  transactions.push(transaction);
  updateLocalStorage();
  updateUI();
}

function updateUI() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  const filtered = transactions.filter(t => {
    if (currentFilter === "all") return true;
    return t.type === currentFilter;
  });

  filtered.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.type);

    li.innerHTML = `
      ${t.text} (₹${t.amount}) 
      <br><small>${t.category} | ${t.date}</small>
      <button onclick="deleteTransaction(${t.id})">X</button>
    `;

    list.appendChild(li);

    if (t.type === "income") {
      income += t.amount;
    } else {
      expense += t.amount;
    }
  });

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = income - expense;
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  updateUI();
}

function filterTransactions(type) {
  currentFilter = type;
  updateUI();
}

function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Initial load
updateUI();