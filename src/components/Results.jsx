import { formatter } from "../util/investment";

export default function Results({ results }) {
  const tableHeaders = [
    "Year",
    "Investment Value",
    "Interest (Year)",
    "Total Interest",
    "Invested Capital",
  ];

  return (
    results.length > 0 && (
      <section className="results">
        <table>
          <thead>
            <tr>
              {tableHeaders.map((header) => (
                <th>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map((rowData) => (
              <tr key={rowData.year}>
                <td>{rowData.year}</td>
                <td>{formatter.format(rowData.investmentValue)}</td>
                <td>{formatter.format(rowData.interest)}</td>
                <td>{formatter.format(rowData.totalInteres)}</td>
                <td>{formatter.format(rowData.investedCapital)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    )
  );
}
