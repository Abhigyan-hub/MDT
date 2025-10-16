# Mobile Data Terminal (MDT)

A full-stack web application inspired by GTA RP police MDT systems (like NoPixel).

## Features

- **Authentication System**: Secure login with session management
- **Dashboard**: Multi-tab interface with navigation
- **Person Search**: Advanced search functionality with detailed results
- **Dark Theme**: Navy blue background (#001233) with gold accents (#FFD700)
- **Responsive Design**: Works on desktop and mobile devices

## Pages

- **Login Page**: Simple username/password authentication
- **Dashboard**: Navigation tabs for different functions
  - Home
  - Search Persons
  - Search Vehicles
  - Create Report
  - Warrants
  - Search Reports
- **Search Page**: Main search interface with results display

## Tech Stack

- React 18 with TypeScript
- TailwindCSS for styling
- React Router for navigation
- Lucide React for icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Demo Credentials

- Username: `admin`
- Password: `password`

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
│   ├── Login.tsx       # Login page
│   ├── Dashboard.tsx   # Main dashboard
│   └── SearchPage.tsx # Search interface
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── types/              # TypeScript type definitions
│   └── index.ts        # Data models
├── App.tsx             # Main app component
└── index.tsx           # App entry point
```

## Styling

The application uses a dark theme with:
- Background: Navy blue (#001233)
- Accent: Gold (#FFD700)
- Text: White/light gray
- Custom scrollbars and hover effects

## Future Enhancements

- Vehicle search functionality
- Report creation and management
- Warrant system
- Real-time data updates
- Advanced filtering options
- Export capabilities

