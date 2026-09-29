interface Props {
  step: number;
}

const steps = [
  "Cart",
  "Address",
  "Shipping",
  "Success",
];

export default function CheckoutSteps({ step }: Props) {
  return (
    <div className="checkout-steps">

      {steps.map((item, index) => (
        <div
          key={item}
          className={`step ${
            step >= index + 1 ? "active" : ""
          }`}
        >
          <div className="step-circle">
            {index + 1}
          </div>

          <span>{item}</span>

          {index !== steps.length - 1 && (
            <div
              className={`step-line ${
                step > index + 1 ? "done" : ""
              }`}
            />
          )}
        </div>
      ))}

    </div>
  );
}