document.addEventListener("DOMContentLoaded", function () {
    fetch("http://localhost:5000/expense")
        .then(response => {
            console.log("Fetch response:", response);
            return response.json();
        })
        .then(data => {
            console.log("Fetched data:", data);
            if (data.success) {
                updateUI(data.expenses, data.totalExpense, data.budgetTarget, data.remainingBalance);
                renderChart(data.expenses);
            } else {
                console.error("Error fetching data:", data.message);
            }
        })
        .catch(error => console.error("Fetch error:", error));
});

function updateUI(expenses, totalExpense, budgetTarget, remainingBalance) {
    console.log("Updating UI with data...");

    // Ensure elements exist before updating
    const totalExpenseEl = document.getElementById("totalExpense");
    const budgetTargetEl = document.getElementById("budgetTarget");
    const remainingBalanceEl = document.getElementById("remainingBalance");
    const tableBody = document.getElementById("expenseTableBody");

    if (!totalExpenseEl || !budgetTargetEl || !remainingBalanceEl || !tableBody) {
        console.error("One or more elements not found in the DOM.");
        return;
    }

    totalExpenseEl.innerText = `₹${totalExpense}`;
    budgetTargetEl.innerText = `₹${budgetTarget}`;
    remainingBalanceEl.innerText = `₹${remainingBalance}`;

    // Clear the table before inserting new rows
    tableBody.innerHTML = "";

    // Use document fragments for performance
    const fragment = document.createDocumentFragment();

    expenses.forEach(expense => {
        const formattedDate = new Date(expense.date).toLocaleDateString("en-IN");

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${formattedDate}</td>
            <td>${expense.category}</td>
            <td>${expense.description}</td>
            <td>₹${expense.amount}</td>
        `;
        fragment.appendChild(row);
    });

    tableBody.appendChild(fragment); // Append all rows at once

    console.log("UI updated successfully!");
}

function renderChart(expenses) {
    console.log("Rendering chart...");

    const chartElement = document.getElementById("expenseChart");
    if (!chartElement) {
        console.error("Chart element not found in the DOM.");
        return;
    }

    const ctx = chartElement.getContext("2d");
    const categories = {};

    expenses.forEach(expense => {
        if (!categories[expense.category]) {
            categories[expense.category] = 0;
        }
        categories[expense.category] += parseFloat(expense.amount);
    });

    // Destroy existing chart instance if any (to prevent duplicate charts)
    if (window.myChart) {
        window.myChart.destroy();
    }

    window.myChart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: Object.keys(categories),
            datasets: [{
                data: Object.values(categories),
                backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56", "#4bc0c0", "#9966ff"],
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: "#fff",
                        font: { size: 14 }
                    }
                }
            }
        }
    });

    console.log("Chart rendered successfully!");
}
