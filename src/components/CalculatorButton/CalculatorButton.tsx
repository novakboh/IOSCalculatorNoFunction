import './CalculatorButton.css'

type CalculatorButtonProps = {
  symbol: string
  backgroundColor: string
}

function CalculatorButton({ symbol, backgroundColor }: CalculatorButtonProps) {
  return (
    <button
      className="calculator-button"
      style={{ backgroundColor: backgroundColor }}
      type="button"
    >
      {symbol}
    </button>
  )
}

export default CalculatorButton