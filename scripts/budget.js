document.getElementById("budgetForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const budgetAmount = document.getElementById("budgetAmount").value;

    fetch("http://localhost:5000/budget/set", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: budgetAmount }),
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("message").innerText = data.message;
        document.getElementById("budgetAmount").value = "";
    })
    .catch(err => console.error("Error:", err));
});
