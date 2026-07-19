// ===== ATM Application Logic =====
// Ported from the Java ATM-Machine project by rajyash1904

// ===== Data Store =====
const accounts = new Map();

// Pre-loaded accounts (same as Java version)
accounts.set(952141, {
    customerNumber: 952141,
    pinNumber: 191904,
    checkingBalance: 1000,
    savingBalance: 5000,
});

accounts.set(123, {
    customerNumber: 123,
    pinNumber: 123,
    checkingBalance: 20000,
    savingBalance: 50000,
});

// ===== State =====
let currentAccount = null;
let currentAccountType = null; // 'checkings' or 'savings'

// ===== Utility: Format Money =====
function formatMoney(amount) {
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

// ===== Screen Navigation =====
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => {
        if (s.classList.contains('active')) {
            s.classList.remove('active');
            s.classList.add('exit');
            setTimeout(() => s.classList.remove('exit'), 300);
        } else {
            s.classList.remove('active', 'exit');
        }
    });

    setTimeout(() => {
        const target = document.getElementById(screenId);
        if (target) {
            target.classList.add('active');
        }
    }, 150);

    // Update balances on account type screen
    if (screenId === 'screen-account-type' && currentAccount) {
        document.getElementById('card-checking-bal').textContent = formatMoney(currentAccount.checkingBalance);
        document.getElementById('card-saving-bal').textContent = formatMoney(currentAccount.savingBalance);
        document.getElementById('user-name').textContent = `Customer #${currentAccount.customerNumber}`;
    }

    // Update balance on actions screen
    if (screenId === 'screen-actions' && currentAccount) {
        updateActionScreen();
    }

    // Clear form errors
    clearMessages();
}

function clearMessages() {
    const errors = document.querySelectorAll('.error-msg, .success-msg');
    errors.forEach(el => el.textContent = '');
}

// ===== Login =====
function handleLogin(event) {
    event.preventDefault();

    const customerNumber = parseInt(document.getElementById('login-customer').value);
    const pinNumber = parseInt(document.getElementById('login-pin').value);
    const errorEl = document.getElementById('login-error');

    if (isNaN(customerNumber) || isNaN(pinNumber)) {
        errorEl.textContent = '⚠ Please enter valid numbers only.';
        return;
    }

    const account = accounts.get(customerNumber);

    if (account && account.pinNumber === pinNumber) {
        currentAccount = account;
        showToast('Login successful!', 'success');
        document.getElementById('login-form').reset();
        errorEl.textContent = '';
        showScreen('screen-account-type');
    } else {
        errorEl.textContent = '⚠ Wrong Customer Number or PIN.';
        shakeElement(document.getElementById('login-form'));
    }
}

// ===== Create Account =====
function handleCreateAccount(event) {
    event.preventDefault();

    const customerNumber = parseInt(document.getElementById('create-customer').value);
    const pinNumber = parseInt(document.getElementById('create-pin').value);
    const errorEl = document.getElementById('create-error');
    const successEl = document.getElementById('create-success');

    errorEl.textContent = '';
    successEl.textContent = '';

    if (isNaN(customerNumber) || isNaN(pinNumber)) {
        errorEl.textContent = '⚠ Please enter valid numbers only.';
        return;
    }

    if (accounts.has(customerNumber)) {
        errorEl.textContent = '⚠ This customer number is already registered.';
        shakeElement(document.getElementById('create-form'));
        return;
    }

    accounts.set(customerNumber, {
        customerNumber: customerNumber,
        pinNumber: pinNumber,
        checkingBalance: 0,
        savingBalance: 0,
    });

    successEl.textContent = '✓ Account created successfully!';
    showToast('Account registered! Redirecting to login...', 'success');
    document.getElementById('create-form').reset();

    setTimeout(() => {
        successEl.textContent = '';
        showScreen('screen-login');
    }, 1500);
}

// ===== Logout =====
function handleLogout() {
    currentAccount = null;
    currentAccountType = null;
    showToast('Logged out successfully.', 'info');
    showScreen('screen-main');
}

// ===== Select Account Type =====
function selectAccount(type) {
    currentAccountType = type;
    showScreen('screen-actions');
}

// ===== Update Action Screen =====
function updateActionScreen() {
    if (!currentAccount || !currentAccountType) return;

    const label = currentAccountType === 'checkings' ? 'Checkings Account' : 'Savings Account';
    const balance = currentAccountType === 'checkings'
        ? currentAccount.checkingBalance
        : currentAccount.savingBalance;

    document.getElementById('action-account-label').textContent = label;
    document.getElementById('action-balance').textContent = formatMoney(balance);
}

// ===== Action Modal =====
function showActionModal(action) {
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');

    const isCheckings = currentAccountType === 'checkings';
    const accountLabel = isCheckings ? 'Checkings' : 'Savings';
    const balance = isCheckings ? currentAccount.checkingBalance : currentAccount.savingBalance;
    const otherLabel = isCheckings ? 'Savings' : 'Checkings';

    let html = '';

    switch (action) {
        case 'balance':
            html = `
                <div class="balance-view">
                    <div class="account-type">${accountLabel} Account</div>
                    <div class="big-amount">${formatMoney(balance)}</div>
                    <p style="color: var(--text-secondary); font-size: 0.8rem; margin-top: 8px;">Available Balance</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-secondary btn-full" onclick="closeModal()">Close</button>
                </div>
            `;
            break;

        case 'withdraw':
            html = `
                <h3>Withdraw Funds</h3>
                <p class="modal-subtitle">Withdraw from your ${accountLabel} account</p>
                <div class="balance-info">
                    <span class="label">Current Balance</span>
                    <span class="value">${formatMoney(balance)}</span>
                </div>
                <div class="input-group">
                    <label for="withdraw-amount">Amount</label>
                    <input type="number" id="withdraw-amount" placeholder="Enter amount" step="0.01" min="0" required>
                </div>
                <div class="error-msg" id="withdraw-error"></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-danger" onclick="handleWithdraw()">Withdraw</button>
                </div>
            `;
            break;

        case 'deposit':
            html = `
                <h3>Deposit Funds</h3>
                <p class="modal-subtitle">Deposit into your ${accountLabel} account</p>
                <div class="balance-info">
                    <span class="label">Current Balance</span>
                    <span class="value">${formatMoney(balance)}</span>
                </div>
                <div class="input-group">
                    <label for="deposit-amount">Amount</label>
                    <input type="number" id="deposit-amount" placeholder="Enter amount" step="0.01" min="0" required>
                </div>
                <div class="error-msg" id="deposit-error"></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-success" onclick="handleDeposit()">Deposit</button>
                </div>
            `;
            break;

        case 'transfer':
            html = `
                <h3>Transfer Funds</h3>
                <p class="modal-subtitle">Transfer from ${accountLabel} to ${otherLabel}</p>
                <div class="balance-info">
                    <span class="label">${accountLabel} Balance</span>
                    <span class="value">${formatMoney(balance)}</span>
                </div>
                <div class="input-group">
                    <label for="transfer-amount">Amount to Transfer</label>
                    <input type="number" id="transfer-amount" placeholder="Enter amount" step="0.01" min="0" required>
                </div>
                <div class="error-msg" id="transfer-error"></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-primary" onclick="handleTransfer()">Transfer</button>
                </div>
            `;
            break;
    }

    content.innerHTML = html;
    overlay.classList.add('active');

    // Focus input if present
    setTimeout(() => {
        const input = content.querySelector('input');
        if (input) input.focus();
    }, 300);
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
}

// ===== Withdraw Handler =====
function handleWithdraw() {
    const input = document.getElementById('withdraw-amount');
    const errorEl = document.getElementById('withdraw-error');
    const amount = parseFloat(input.value);

    if (isNaN(amount) || amount <= 0) {
        errorEl.textContent = '⚠ Please enter a valid amount.';
        return;
    }

    const isCheckings = currentAccountType === 'checkings';
    const balance = isCheckings ? currentAccount.checkingBalance : currentAccount.savingBalance;

    if (balance - amount < 0) {
        errorEl.textContent = '⚠ Insufficient funds. Balance cannot be negative.';
        shakeElement(input);
        return;
    }

    if (isCheckings) {
        currentAccount.checkingBalance -= amount;
    } else {
        currentAccount.savingBalance -= amount;
    }

    showToast(`Withdrew ${formatMoney(amount)} successfully!`, 'success');
    closeModal();
    updateActionScreen();
    updateAccountTypeBalances();
}

// ===== Deposit Handler =====
function handleDeposit() {
    const input = document.getElementById('deposit-amount');
    const errorEl = document.getElementById('deposit-error');
    const amount = parseFloat(input.value);

    if (isNaN(amount) || amount <= 0) {
        errorEl.textContent = '⚠ Please enter a valid amount.';
        return;
    }

    if (currentAccountType === 'checkings') {
        currentAccount.checkingBalance += amount;
    } else {
        currentAccount.savingBalance += amount;
    }

    showToast(`Deposited ${formatMoney(amount)} successfully!`, 'success');
    closeModal();
    updateActionScreen();
    updateAccountTypeBalances();
}

// ===== Transfer Handler =====
function handleTransfer() {
    const input = document.getElementById('transfer-amount');
    const errorEl = document.getElementById('transfer-error');
    const amount = parseFloat(input.value);

    if (isNaN(amount) || amount <= 0) {
        errorEl.textContent = '⚠ Please enter a valid amount.';
        return;
    }

    const isCheckings = currentAccountType === 'checkings';
    const sourceBalance = isCheckings ? currentAccount.checkingBalance : currentAccount.savingBalance;

    if (sourceBalance - amount < 0) {
        errorEl.textContent = '⚠ Insufficient funds. Balance cannot be negative.';
        shakeElement(input);
        return;
    }

    if (isCheckings) {
        currentAccount.checkingBalance -= amount;
        currentAccount.savingBalance += amount;
    } else {
        currentAccount.savingBalance -= amount;
        currentAccount.checkingBalance += amount;
    }

    const target = isCheckings ? 'Savings' : 'Checkings';
    showToast(`Transferred ${formatMoney(amount)} to ${target}!`, 'success');
    closeModal();
    updateActionScreen();
    updateAccountTypeBalances();
}

// ===== Update account type screen balances =====
function updateAccountTypeBalances() {
    if (currentAccount) {
        document.getElementById('card-checking-bal').textContent = formatMoney(currentAccount.checkingBalance);
        document.getElementById('card-saving-bal').textContent = formatMoney(currentAccount.savingBalance);
    }
}

// ===== Toast Notifications =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');

    const iconSvg = {
        success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${iconSvg[type] || iconSvg.info}</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Shake Animation =====
function shakeElement(el) {
    el.style.animation = 'none';
    el.offsetHeight; // trigger reflow
    el.style.animation = 'shake 0.4s ease';
    setTimeout(() => el.style.animation = '', 400);
}

// Add shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
`;
document.head.appendChild(style);

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('modal-overlay');
        if (modal.classList.contains('active')) {
            closeModal();
        }
    }
});

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
    showScreen('screen-main');
});
