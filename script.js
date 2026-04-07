
let transactions;
let currentFilter = 'All';

// Fetch transactions from data.json
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        // 'data' now contains your 50 transactions
        transactions = data;
        createFilterButtons();
        displayTransactions();
    });

// Load transactions from localStorage or initialize with sample data
function displayTransactions() {
    transactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
                            <td>${transaction.category}</td>
                            <td>${transaction.concept}</td>
                            <td class="${transaction.type}">${transaction.type}</td>
                            <td>$${transaction.amount.toFixed(2)}</td>
                            <td>${transaction.date} <br/> <p class="hour">${transaction.hour}</p></td>
                            <td>${transaction.paymentMethod}</td>
                            <td>${transaction.cardBank}</td>
                        `;
        document.querySelector('table tbody').appendChild(row);
    });
}


// Get unique categories for filter buttons
function getUniqueCategories() {
    const categories = transactions.map(t => t.category);
    return ['All', ...new Set(categories)];
}

// Get count of transactions for a specific category
function getCategoryCount(category) {
    if (category === 'All') {
        return transactions.length;
    }
    return transactions.filter(t => t.category === category).length;
}

// Create filter buttons based on unique categories
function createFilterButtons() {
    const categories = getUniqueCategories();
    const container = document.getElementById('filterButtons');

    container.innerHTML = categories.map(category => `
        <button class="filter-btn ${category === currentFilter ? 'active' : ''}" 
                onclick="filterByCategory('${category}')">
            ${category} (${getCategoryCount(category)})
        </button>
    `).join('');
}

// Filter transactions by category and update the table and stats
function filterByCategory(category) {
    currentFilter = category;  // Remember which button is active

    let filteredData;
    if (category === 'All') {
        filteredData = transactions;  // Show everything
    } else {
        filteredData = transactions.filter(t => t.category === category);
    }
    displayTable(filteredData);  // Show filtered results
    updateStats(filteredData);    // Update summary numbers
    createFilterButtons();        // Refresh button styles
}

// Display transactions in the table based on the provided data
function displayTable(data) {
    const tableBody = document.querySelector('table tbody');
    tableBody.innerHTML = '';  // Clear existing rows
    data.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `                          <td>${transaction.category}</td>
                            <td>${transaction.concept}</td>
                            <td class="${transaction.type}">${transaction.type}</td>
                            <td>$${transaction.amount.toFixed(2)}</td>
                            <td>${transaction.date} <br/> <p class="hour">${transaction.hour}</p></td>
                            <td>${transaction.paymentMethod}</td>
                            <td>${transaction.cardBank}</td>
                        `;
        tableBody.appendChild(row);
    });
}

function updateStats(data) {
    let totalIncome = 0;
    let totalExpenses = 0;

    data.forEach(t => {
        if (t.type === 'income') totalIncome += t.amount;
        if (t.type === 'expense') totalExpenses += t.amount;
    });

    const statsDiv = document.getElementById('stats');
    statsDiv.innerHTML = `
                <strong>Filter: ${currentFilter}</strong> | 
                Records: ${data.length} | 
                Total Income: $${totalIncome.toFixed(2)} | 
                Total Expenses: $${totalExpenses.toFixed(2)} | 
                Net: $${(totalIncome - totalExpenses).toFixed(2)}
            `;
}