// ===== SELECT ELEMENTS =====

// INCOME
const addIncomeForm = document.getElementById("addIncomeBtn");
const incomeDescription = document.getElementById("displayIncome");
const incomeAmountInput = document.getElementById("incomeAmount");
const displayIncomeList = document.getElementById("display-incomeList");

// EXPENSE
const addExpenseForm = document.getElementById("addExpensesBtn");
const expenseDescription = document.getElementById("displayExpenses");
const expenseAmountInput = document.getElementById("ExpensesAmount");
const displayExpensesList = document.getElementById("display-ExpensesList");

// TOTALS
const totalIncomeEl = document.getElementById("total-income");
const totalExpensesEl = document.getElementById("total-expenses");
const balanceEl = document.getElementById("balance");

const summaryIncome = document.getElementById("summary-income");
const summaryExpense = document.getElementById("summary-expense");


// ===== LOCAL STORAGE =====

let incomes = JSON.parse(localStorage.getItem("incomes")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


// ===== CHART =====

const ctx = document.getElementById("myChart");

let chart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Income", "Expenses"],
        datasets: [{
            data: [0, 0]
        }]
    }
});


// ===== UPDATE TOTALS =====

function updateTotals() {

    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);
    const balance = totalIncome - totalExpenses;

    totalIncomeEl.textContent = "₦" + totalIncome;
    totalExpensesEl.textContent = "₦" + totalExpenses;
    balanceEl.textContent = "₦" + balance;

    summaryIncome.textContent = "₦" + totalIncome;
    summaryExpense.textContent = "₦" + totalExpenses;

    // update chart
    chart.data.datasets[0].data = [totalIncome, totalExpenses];
    chart.update();

    // save
    localStorage.setItem("incomes", JSON.stringify(incomes));
    localStorage.setItem("expenses", JSON.stringify(expenses));
}


// ===== DISPLAY INCOME =====

function renderIncome() {

    displayIncomeList.innerHTML = "";

    incomes.forEach((item, index) => {

        const div = document.createElement("div");

        div.innerHTML = `
            ${item.desc} - ₦${item.amount}
            <button data-index="${index}" class="delete-income">❌</button>
        `;

        displayIncomeList.appendChild(div);
    });
}


// ===== DISPLAY EXPENSES =====

function renderExpenses() {

    displayExpensesList.innerHTML = "";

    expenses.forEach((item, index) => {

        const div = document.createElement("div");

        div.innerHTML = `
            ${item.desc} - ₦${item.amount}
            <button data-index="${index}" class="delete-expense">❌</button>
        `;

        displayExpensesList.appendChild(div);
    });
}


// ===== ADD INCOME =====

addIncomeForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const desc = incomeDescription.value;
    const amount = Number(incomeAmountInput.value);

    incomes.push({
        desc: desc,
        amount: amount
    });

    incomeDescription.value = "";
    incomeAmountInput.value = "";

    renderIncome();
    updateTotals();
});


// ===== ADD EXPENSE =====

addExpenseForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const desc = expenseDescription.value;
    const amount = Number(expenseAmountInput.value);

    expenses.push({
        desc: desc,
        amount: amount
    });

    expenseDescription.value = "";
    expenseAmountInput.value = "";

    renderExpenses();
    updateTotals();
});


// ===== DELETE INCOME =====

displayIncomeList.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-income")) {

        const index = e.target.dataset.index;

        incomes.splice(index, 1);

        renderIncome();
        updateTotals();
    }
});


// ===== DELETE EXPENSE =====

displayExpensesList.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-expense")) {

        const index = e.target.dataset.index;

        expenses.splice(index, 1);

        renderExpenses();
        updateTotals();
    }
});


// ===== LOAD SAVED DATA =====

renderIncome();
renderExpenses();
updateTotals();