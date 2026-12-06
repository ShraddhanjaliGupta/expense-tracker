
const expenseForm = document.getElementById("expenseForm");
const amountInput = document.getElementById("amount");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expenseList");
const submitBtn = document.getElementById("submitBtn");

// Get expenses from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let editId = null;

// Save expenses in Local Storage
function saveToLocalStorage() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach(function(expense) {

        const li = document.createElement("li");

        li.textContent = `${expense.amount} - ${expense.category} - ${expense.description} `;

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Expense";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit Expense";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {
            editExpense(expense.id);
        });

        li.appendChild(deleteBtn);
        li.appendChild(editBtn);

        expenseList.appendChild(li);
    });
}

// Add or Update Expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const amount = amountInput.value;
    const description = descriptionInput.value;
    const category = categoryInput.value;

    if (editId !== null) {

        // Update existing expense
        expenses = expenses.map(function(expense) {

            if (expense.id === editId) {
                return {
                    ...expense,
                    amount: amount,
                    description: description,
                    category: category
                };
            }

            return expense;
        });

        editId = null;
        submitBtn.textContent = "Add Expense";

    } else {

        // Create new expense
        const expense = {
            id: Date.now(),
            amount: amount,
            description: description,
            category: category
        };

        expenses.push(expense);
    }

    saveToLocalStorage();
    displayExpenses();

    expenseForm.reset();
});

// Delete Expense
function deleteExpense(id) {

    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveToLocalStorage();
    displayExpenses();
}

// Edit Expense
function editExpense(id) {

    const expense = expenses.find(function(expense) {
        return expense.id === id;
    });

    amountInput.value = expense.amount;
    descriptionInput.value = expense.description;
    categoryInput.value = expense.category;

    editId = id;

    submitBtn.textContent = "Update Expense";
}

// Display saved expenses when page loads
displayExpenses();
