/* All household data and mutations stay in memory. Reload to reset. */
(function () {
  'use strict';
  const categories = [
    ['Housing', 1800, 'needs', '⌂'], ['Groceries', 650, 'needs', '◒'],
    ['Utilities', 230, 'needs', 'ϟ'], ['Transport', 260, 'needs', '↔'],
    ['Dining out', 220, 'wants', '♧'], ['Health', 180, 'needs', '✚'],
    ['Entertainment', 160, 'wants', '♫'], ['Subscriptions', 60, 'wants', '▤'],
    ['Household goods', 120, 'needs', '▧'], ['Personal care', 90, 'wants', '✦']
  ].map(([name, budget, group, icon]) => ({ name, budget, group, icon }));
  const rows = [
    ['2026-11-01', 'Salary — Northwind Studio', 'Income', 6800],
    ['2026-11-01', 'Rent — Maple Court', 'Housing', -1800],
    ['2026-11-03', 'GreenMart groceries', 'Groceries', -86.40],
    ['2026-11-08', 'Weekend grocery shop', 'Groceries', -142.60],
    ['2026-11-15', 'GreenMart family shop', 'Groceries', -198],
    ['2026-11-22', 'Thanksgiving pantry stock-up', 'Groceries', -185],
    ['2026-11-05', 'City electric & water', 'Utilities', -134],
    ['2026-11-06', 'Home internet', 'Utilities', -80],
    ['2026-11-04', 'Shell — fuel refill', 'Transport', -61],
    ['2026-11-07', 'Monthly transit passes', 'Transport', -170],
    ['2026-11-09', 'Sunday lunch — Little Olive', 'Dining out', -68],
    ['2026-11-16', 'Family dinner — Noodle House', 'Dining out', -94],
    ['2026-11-23', 'Friday pizza & takeout', 'Dining out', -84],
    ['2026-11-11', 'Family pharmacy & copay', 'Health', -96],
    ['2026-11-14', 'Movie night at the Rialto', 'Entertainment', -48],
    ['2026-11-21', 'Science museum family tickets', 'Entertainment', -84],
    ['2026-11-02', 'Music family plan', 'Subscriptions', -15],
    ['2026-11-12', 'Streaming & cloud plans', 'Subscriptions', -32],
    ['2026-11-18', 'Home essentials — Target', 'Household goods', -88],
    ['2026-11-24', 'Haircuts — Main Street', 'Personal care', -64],
    ['2026-10-25', 'GreenMart groceries', 'Groceries', -121.80],
    ['2026-10-27', 'Autumn dinner with friends', 'Dining out', -76],
    ['2026-10-29', 'Shell — fuel refill', 'Transport', -58.20],
    ['2026-10-30', 'Pumpkins & home supplies', 'Household goods', -42]
  ];
  const state = {
    income: 6800, month: '2026-11', categories,
    transactions: rows.map(([date, description, category, amount], i) => ({ id: i + 1, date, description, category, amount })),
    goals: [
      { id: 'emergency', name: 'Emergency fund', target: 10000, saved: 6250, icon: '⌂', note: 'A little peace of mind', color: 'green' },
      { id: 'kyoto', name: 'Kyoto trip', target: 3200, saved: 1480, icon: '✿', note: 'Making room for adventure', color: 'amber' },
      { id: 'laptop', name: 'New laptop', target: 1500, saved: 900, icon: '▱', note: 'An upgrade worth saving for', color: 'blue' }
    ],
    monthlyTotals: [{ label: 'Sep', value: 4120 }, { label: 'Oct', value: 4486 }]
  };
  const round = value => Math.round((value + Number.EPSILON) * 100) / 100;
  function spent(name) {
    return round(-state.transactions.filter(t => t.date.startsWith(state.month) && t.amount < 0 && (!name || t.category === name)).reduce((sum, t) => sum + t.amount, 0));
  }
  function addTransaction({ date, description, category, amount }) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !description.trim() || !Number.isFinite(amount) || amount <= 0 || !categories.some(c => c.name === category)) throw new Error('Please enter a date, description, category and amount greater than zero.');
    state.transactions.push({ id: Math.max(...state.transactions.map(t => t.id)) + 1, date, description: description.trim(), category, amount: -round(amount) });
  }
  function setBudget(name, value) {
    const category = categories.find(c => c.name === name);
    if (category && Number.isFinite(value) && value >= 0) category.budget = round(value);
  }
  function addToGoal(id) {
    const goal = state.goals.find(g => g.id === id);
    if (goal) goal.saved = round(goal.saved + 50);
  }
  window.Hearth = { state, spent, addTransaction, setBudget, addToGoal, round };
})();
