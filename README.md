# 🏧 ATM Web App

A modern web-based ATM simulator with a sleek dark glassmorphism UI — supports login, account creation, deposits, withdrawals, and inter-account fund transfers.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)

---

## ✨ Features

- 🔐 **Secure Login** — Authenticate with customer number & PIN
- 🆕 **Account Creation** — Register new bank accounts on the fly
- 💰 **Deposit Funds** — Add money to Checkings or Savings accounts
- 💸 **Withdraw Funds** — Withdraw with real-time balance validation
- 🔄 **Fund Transfer** — Transfer between Checkings and Savings accounts
- 📊 **Balance View** — Check your current account balance anytime
- 🎨 **Premium UI** — Dark theme with glassmorphism, gradients & smooth animations
- 📱 **Responsive** — Works on desktop and mobile screens

---

## 🖥️ Screenshots

### Welcome Screen
The main landing page with Login and Create Account options.

### Account Dashboard
View your Checkings and Savings accounts with real-time balances.

### Action Modals
Deposit, withdraw, and transfer with an intuitive modal interface.

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 (for local server) **or** any static file server

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/rehmanadib/atm-web-app-.git
   cd atm-web-app-
   ```

2. **Start a local server**
   ```bash
   python3 -m http.server 3000 --directory frontend
   ```

3. **Open in browser**
   ```
   http://localhost:3000
   ```

### Test Accounts

The app comes with 2 pre-loaded accounts for testing:

| Customer Number | PIN      | Checkings  | Savings    |
| --------------- | -------- | ---------- | ---------- |
| `123`           | `123`    | $20,000.00 | $50,000.00 |
| `952141`        | `191904` | $1,000.00  | $5,000.00  |

---

## 📁 Project Structure

```
atm-web-app-/
├── frontend/
│   ├── index.html      # Main HTML structure
│   ├── style.css       # Dark glassmorphism theme & animations
│   └── app.js          # ATM logic (accounts, transactions)
├── ATM/
│   ├── ATM.java        # Original Java entry point
│   ├── Account.java    # Java account model & operations
│   └── OptionMenu.java # Java console menu system
├── README.md
└── LICENSE
```

---

## 🛠️ Tech Stack

| Layer      | Technology       | Purpose                          |
| ---------- | ---------------- | -------------------------------- |
| Structure  | HTML5            | Page layout and semantic markup  |
| Styling    | Vanilla CSS3     | Glassmorphism dark theme & animations |
| Logic      | Vanilla JavaScript | ATM operations & state management |
| Backend*   | Java (original)  | Original console-based ATM logic |

> *The web frontend is a standalone port — no Java backend required to run it.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Originally inspired by [rajyash1904/ATM-Machine](https://github.com/rajyash1904/ATM-Machine) (Java console version)
- Web frontend built with modern UI design principles