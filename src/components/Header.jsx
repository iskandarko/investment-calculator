import appLogo from "../assets/investment-calculator-logo.png";

export default function Header() {
  return (
    <header className="header">
      <img src={appLogo} className="header__img" alt="App logo"></img>
      <h1 className="header__title">Investment Calculator</h1>
    </header>
  );
}
