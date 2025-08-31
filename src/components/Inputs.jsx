export default function Inputs({ onInputChange, inputValues }) {
  const inputFields = [
    {
      id: "initialInvestment",
      label: "Initial Investment",
    },
    {
      id: "annualInvestment",
      label: "Anual Investment",
    },
    {
      id: "expectedReturn",
      label: "Expected return",
    },
    {
      id: "duration",
      label: "Duration",
    },
  ];

  return (
    <section className="user-input">
      <div className="input-group">
        {inputFields.map((input) => (
          <div className="input-group__item" key={input.id}>
            <label className="user-input__label" htmlFor={input.id}>
              {input.label}
            </label>
            <input
              className="user-input__input"
              min={input.id === "duration" ? 1 : ""}
              type="number"
              step={input.id === "duration" ? 1 : "0.5"}
              id={input.id}
              name={input.id}
              value={inputValues[input.id]}
              required
              onChange={(e) =>
                onInputChange({ id: input.id, value: e.target.value })
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}
