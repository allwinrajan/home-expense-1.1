document.getElementById("expenseForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;

    if (!date || !category || !description || !amount) {
        alert("Please fill in all fields");
        return;
    }

    fetch("http://localhost:5000/expense/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, category, description, amount }),
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("Expense added successfully!");
            document.getElementById("expenseForm").reset();
        } else {
            alert("Error adding expense: " + data.message);
        }
    })
    .catch(error => console.error("Error:", error));
});
