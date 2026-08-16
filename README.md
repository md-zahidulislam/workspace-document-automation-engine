# Enterprise Workspace Document Generation Engine

An advanced Google Workspace automation application designed to optimize business operations, asset management, and bulk resource provisioning. This cloud-native tool automates template duplication workflows using dynamic configuration mapping and enterprise access governance structures.

**Engineered & Developed by:** [Md Zahidul Islam](https://github.com/md-zahidulislam)

---

## 🚀 Key Architectural Features

- **Dynamic Tokenized Filename Templating**: Evaluates pattern matrices such as `{F1}_{C2}_{F2}` at runtime, combining fixed configuration text and data variables from spreadsheets into descriptive names.
- **Granular IAM & Privilege Access Routing**: Switches dynamically between public link generation and private email white-listing configurations for document viewing or editing roles.
- **Idempotent Data Overwrite Strategies**: Implements conflict handling options (`Force Overwrite` or `Skip If Populated`) to safely restart failed runs or run updates without overwriting existing data.
- **Modern User Experience**: Integrates a responsive UI sidebar panel using a clean, accessible layout designed for high operational throughput.

---

## 🛠️ System Architecture Diagram

[ Google Sheet Data Model ]
│├── (Triggers Automation Framework) ──> [ Workspace Control UI Panel ]
│[ Duplicated Nodes via Linked API ] <─── [ Engine ] <─────┘
│└─── (Access Control Layer) ───> [ Anyone with Link / Targeted IAM ]

## 📦 Project Directory Structure
├── Code.gs     # Main script handling Google Sheets logic, Drive API operations, and authorization loops
└── Index.html  # Cloud-native responsive control interface optimized for high productivity
## 🔧 Installation & Deployment Guide

1. Open your target spreadsheet in **Google Sheets**.
2. Navigate to **Extensions** > **Apps Script**.
3. Create two project files mirroring this repository (`Code.gs` and `Index.html`).
4. Replace their content with the corresponding code from this source control, and click **Save**.
5. Reload your Spreadsheet window. A custom menu item **`Workspace Automation`** will render in your tool tray.
6. Trigger **Launch Control Panel** to authenticate and authorize the system lifecycle handlers.

---

## 📄 License
This architecture is released under the **MIT License**. Author credits must remain retained across forks and distributions.
