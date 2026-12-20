# Nexora — Five Apps, One Home

Nexora is a unified workspace dashboard concept for Wyrd Media Labs. It brings Projects, Clients, Finance, Hiring and Sales into one interface, helping teams manage their work without switching between disconnected tools.

## Project Links

- **GitHub Repository:** https://github.com/muzammil-ja/nexora-platform
- **Live Demo:** https://nexora-platform-mu.vercel.app/

## Features

### 1. Unified Workspace Navigation
- Five integrated workspace areas: Projects, Clients, Finance, Hiring and Sales.
- Simple navigation to move between different apps.
- Admin view with access to all five apps.
- Editor view with access limited to Projects and Clients.

### 2. Home Dashboard
- Consolidated overview of the workspace.
- Highlights work that needs attention today.
- Separates tasks waiting on the client from tasks waiting on the internal team.
- Shows key information from all five workspace areas.

### 3. Before the Client Call
A dedicated client briefing page that brings together:
- Client information and contact details.
- Last client message, visible without scrolling.
- Items waiting on the client.
- Items waiting on the internal team.
- Active projects and their owners.
- Outstanding invoice information.
- Sales opportunity details.
- Hiring pipeline information.

### 4. Design System
A dedicated Design System page documenting the shared visual language:

- Colour palette
- Typography scale
- Spacing scale
- Buttons
- Inputs
- Table rows
- Status tags
- Cards
- Tabs
- Empty states
- Alerts

### 5. Data States
The application supports three demonstration states:

| State | Description |
|---|---|
| Normal | Standard sample workspace data |
| Empty | Zero records with appropriate empty-state messages |
| Overloaded | Five times the sample data to demonstrate information density |

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- Lucide React

## Getting Started

### Prerequisites
- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/muzammil-ja/nexora-platform.git
```

Navigate to the project:

```bash
cd nexora-platform
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The production build is generated in the `dist` directory.

## Testing

- Switch between Admin and Editor using the role selector.
- Use the data-state selector to test Normal, Empty and Overloaded states.
- Open the Client Call Brief to review the consolidated client information.
- Visit the Design System page to explore reusable UI components.

## AI Tools Usage Note

ChatGPT was used during development for brainstorming, implementation guidance, debugging assistance and reviewing UI behaviour. AI suggestions were reviewed and integrated during development, with code changes, testing and final implementation carried out as part of the project work.

## Project Structure

```text
nexora-platform/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

Built as a unified workspace dashboard concept for Wyrd Media Labs.