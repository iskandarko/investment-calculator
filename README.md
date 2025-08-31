# Investment Calculator

A modern React-based investment calculator that helps you visualize the growth of your investments over time with compound interest.

## Features

- **Interactive Input Form**: Enter your initial investment, annual contributions, expected return rate, and investment duration
- **Real-time Calculations**: See results update as you modify inputs
- **Detailed Results Table**: View year-by-year breakdown of investment growth
- **Professional UI**: Clean, modern interface with responsive design
- **Currency Formatting**: All monetary values displayed in USD format

## Screenshot

The app features a dark theme with green accents and displays:
- Investment value at end of each year
- Interest earned per year
- Total interest accumulated
- Total invested capital

## Getting Started

### Prerequisites

- Node.js (version specified in `.nvmrc`)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/iskandarko/investment-calculator.git
cd investment-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Usage

1. **Initial Investment**: Enter your starting investment amount
2. **Annual Investment**: Enter how much you plan to invest each year
3. **Expected Return**: Enter your expected annual return rate (as a percentage)
4. **Duration**: Enter the number of years you plan to invest

The calculator will automatically display a detailed table showing:
- Year-by-year investment growth
- Annual interest earned
- Cumulative interest
- Total capital invested

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App header with logo and title
│   ├── Inputs.jsx          # Input form component
│   └── Results.jsx         # Results table component
├── util/
│   └── investment.jsx      # Investment calculation logic
├── assets/
│   └── investment-calculator-logo.png
├── App.js                  # Main app component
├── index.js               # React app entry point
└── index.css              # Global styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Technologies Used

- **React 19.0.0** - Frontend framework
- **Create React App** - Build tooling and development server
- **CSS3** - Styling with gradients and modern layouts
- **JavaScript ES6+** - Modern JavaScript features

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
