
// Get HTML elements
const expenseForm = document.getElementById("expenseForm");

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

const errorMessage = document.getElementById("errorMessage");
const emptyMessage = document.getElementById("emptyMessage");

// Load expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Display expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    // Display empty message
    emptyMessage.style.display =
        expenses.length === 0 ? "block" : "none";

    // Display each expense
    expenses.forEach(function(expense) {

        const li = document.createElement("li");

        const details = document.createElement("div");
        details.className = "expense-details";

        const name = document.createElement("strong");
        name.textContent = expense.name;

        const amount = document.createElement("span");
        amount.textContent = "₹" + expense.amount.toFixed(2);

        details.appendChild(name);
        details.appendChild(amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);

    });

    // Calculate total using reduce()
    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalAmount.textContent = "₹" + total.toFixed(2);

    // Save expenses in localStorage
    localStorage.setItem("expenses", JSON.stringify(expenses));

}

// Add new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    // Form validation
    if (name === "" || expenseAmount.value.trim() === "") {
        errorMessage.textContent = "Please fill in all fields!";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Please enter a valid amount greater than zero!";
        return;
    }

    // Create expense object
    const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    // Add expense to array
    expenses.push(newExpense);

    // Clear form
    expenseName.value = "";
    expenseAmount.value = "";

    errorMessage.textContent = "";

    // Update display
    displayExpenses();

});

// Delete expense
function deleteExpense(id) {

    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    displayExpenses();

}

// Display saved expenses when page opens
displayExpenses();
