(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const H = window.Hearth;
    const V = window.Views;
    const view = document.getElementById('view');
    const routes = { '/': ['dashboard', 'Dashboard'], '/budget': ['budget', 'Budget planner'], '/transactions': ['transactions', 'Transactions'], '/goals': ['goals', 'Savings goals'], '/insights': ['insights', 'Insights'] };
    let currentRoute = '';
    let filters = { category: '', query: '' };
    function updateTransactions() {
      document.getElementById('transaction-results').innerHTML = V.transactionResults(filters.category, filters.query);
    }
    function renderRoute() {
      let path = location.hash.slice(1) || '/';
      if (!routes[path]) {
        path = '/';
        history.replaceState(null, '', '#/');
      }
      const [renderer, title] = routes[path];
      view.innerHTML = V[renderer]();
      document.title = `${title} · Hearth & Ledger`;
      document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === '#' + path) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      if (path === '/transactions') {
        document.getElementById('transaction-search').value = filters.query;
        document.getElementById('transaction-category').value = filters.category;
        updateTransactions();
      }
      if (currentRoute && currentRoute !== path) {
        view.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }
      currentRoute = path;
    }
    window.addEventListener('hashchange', renderRoute);
    view.addEventListener('input', event => {
      const input = event.target;
      if (input.matches('[data-budget]')) {
        if (input.value === '' || !input.validity.valid) return;
        H.setBudget(input.dataset.budget, input.valueAsNumber);
        document.getElementById('budget-totals').innerHTML = V.budgetTotals();
        const index = H.state.categories.findIndex(c => c.name === input.dataset.budget);
        document.getElementById(`budget-progress-${index}`).innerHTML = V.budgetStatus(H.state.categories[index]);
      }
      if (input.id === 'transaction-search') {
        filters.query = input.value;
        updateTransactions();
      }
    });
    view.addEventListener('change', event => {
      if (event.target.id === 'transaction-category') {
        filters.category = event.target.value;
        updateTransactions();
      }
    });
    view.addEventListener('submit', event => {
      if (event.target.id !== 'transaction-form') return;
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const notice = document.getElementById('transaction-notice');
      try {
        const date = fields.get('date');
        H.addTransaction({ date, description: fields.get('description'), category: fields.get('category'), amount: Number(fields.get('amount')) });
        filters = { category: '', query: '' };
        document.getElementById('transaction-search').value = '';
        document.getElementById('transaction-category').value = '';
        updateTransactions();
        form.reset();
        notice.className = 'notice';
        notice.textContent = `Transaction added. ${date.startsWith(H.state.month) ? `November spending is now ${V.money(H.spent(), true)}.` : 'Your October entry is in the ledger.'}`;
      } catch (error) {
        notice.className = 'notice error';
        notice.textContent = error.message;
      }
    });
    view.addEventListener('click', event => {
      const button = event.target.closest('[data-goal]');
      if (!button) return;
      const id = button.dataset.goal;
      H.addToGoal(id);
      view.innerHTML = V.goals();
      view.querySelector(`[data-goal="${id}"]`).focus({ preventScroll: true });
      const goal = H.state.goals.find(g => g.id === id);
      document.getElementById('goal-notice').textContent = `$50 added to ${goal.name}. You’ve saved ${V.money(goal.saved)} so far.`;
    });
    renderRoute();
  });
})();
