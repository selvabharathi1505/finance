let pieChart, barChart;

function calculateBudget() {

  const salary = getValue("salary");
  const otherIncome = getValue("otherIncome");

  const housing = getValue("housing");
  const utilities = getValue("utilities");
  const food = getValue("food");
  const transport = getValue("transport");
  const entertainment = getValue("entertainment");
  const other = getValue("other");

  const totalIncome = salary + otherIncome;
  const totalExpenses =
    housing + utilities + food + transport + entertainment + other;

  const savings = totalIncome - totalExpenses;

  document.getElementById("totalIncome").innerText = totalIncome;
  document.getElementById("totalExpenses").innerText = totalExpenses;
  document.getElementById("savings").innerText = savings;

  document.getElementById("chartsSection").style.display = "block";

  drawPieChart(housing, utilities, food, transport, entertainment, other);
  drawSummaryBarChart(totalIncome, totalExpenses, savings);

  generatePersonalizedAdvice(
    totalIncome,
    totalExpenses,
    savings,
    housing,
    utilities + food + transport
  );
}

function getValue(id) {
  return Number(document.getElementById(id).value) || 0;
}

/* ---------------- PIE CHART ---------------- */
function drawPieChart(h, u, f, t, e, o) {
  if (pieChart) pieChart.destroy();

  pieChart = new Chart(document.getElementById("expensePieChart"), {
    type: "pie",
    data: {
      labels: ["Housing", "Utilities", "Food", "Transport", "Entertainment", "Other"],
      datasets: [{
        data: [h, u, f, t, e, o]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

/* ---------------- BAR CHART ---------------- */
function drawSummaryBarChart(income, expenses, savings) {
  if (barChart) barChart.destroy();

  barChart = new Chart(document.getElementById("summaryBarChart"), {
    type: "bar",
    data: {
      labels: ["Income", "Expenses", "Savings"],
      datasets: [{
        label: "Amount (₹)",
        data: [income, expenses, savings],
        backgroundColor: [
          "#0d6efd", // Blue - Income
          "#dc3545", // Red - Expenses
          "#198754"  // Green - Savings
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

/* ---------------- FINANCIAL FORMULA–BASED ADVICE ---------------- */
function generatePersonalizedAdvice(
  income,
  expenses,
  savings,
  housingExpense,
  essentialExpenses
) {

  let adviceHTML = "";

  if (income === 0) {
    adviceHTML = `<div class="alert alert-warning">
      Please enter income to receive financial advice.
    </div>`;
    document.getElementById("personalizedAdvice").innerHTML = adviceHTML;
    return;
  }

  const savingsRate = (savings / income) * 100;
  const expenseRatio = (expenses / income) * 100;
  const housingRate = (housingExpense / income) * 100;
  const emergencyFund = essentialExpenses * 6;

  if (savingsRate >= 20) {
    adviceHTML += `
      <div class="alert alert-success">
        <strong>✔ Strong Savings Rate</strong><br>
        Your savings rate is <b>${savingsRate.toFixed(1)}%</b>.
      </div>`;
  } else if (savingsRate >= 10) {
    adviceHTML += `
      <div class="alert alert-warning">
        <strong>⚠ Moderate Savings</strong><br>
        Your savings rate is <b>${savingsRate.toFixed(1)}%</b>.
      </div>`;
  } else {
    adviceHTML += `
      <div class="alert alert-danger">
        <strong>✖ Low Savings</strong><br>
        Your savings rate is only <b>${savingsRate.toFixed(1)}%</b>.
      </div>`;
  }

  if (expenseRatio <= 80) {
    adviceHTML += `
      <div class="alert alert-success">
        <strong>✔ Controlled Spending</strong><br>
        You spend <b>${expenseRatio.toFixed(1)}%</b> of income.
      </div>`;
  } else {
    adviceHTML += `
      <div class="alert alert-danger">
        <strong>✖ Overspending Alert</strong><br>
        Expenses are <b>${expenseRatio.toFixed(1)}%</b> of income.
      </div>`;
  }

  if (housingRate <= 30) {
    adviceHTML += `
      <div class="alert alert-success">
        <strong>✔ Healthy Housing Cost</strong><br>
        Housing is <b>${housingRate.toFixed(1)}%</b> of income.
      </div>`;
  } else {
    adviceHTML += `
      <div class="alert alert-danger">
        <strong>✖ High Housing Cost</strong><br>
        Housing is <b>${housingRate.toFixed(1)}%</b> of income.
      </div>`;
  }

  adviceHTML += `
    <div class="alert alert-info">
      <strong>Emergency Fund Target</strong><br>
      Recommended: <b>₹${emergencyFund}</b> (6 months).
    </div>`;

  document.getElementById("personalizedAdvice").innerHTML = adviceHTML;
}
