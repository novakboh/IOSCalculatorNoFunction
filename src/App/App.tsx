import CalculatorButton from '../components/CalculatorButton/CalculatorButton.tsx'
import './App.css'

function App() {
  return (
    <div className="page">
      <div className="calculator">

        <div className="display">
          0
        </div>

        <div className="buttons">
          <CalculatorButton symbol="⌫" backgroundColor="#717171" />
          <CalculatorButton symbol="AC" backgroundColor="#717171" />
          <CalculatorButton symbol="%" backgroundColor="#717171" />
          <CalculatorButton symbol="÷" backgroundColor="#ff8b00" />

          <CalculatorButton symbol="7" backgroundColor="#474747" />
          <CalculatorButton symbol="8" backgroundColor="#474747" />
          <CalculatorButton symbol="9" backgroundColor="#474747" />
          <CalculatorButton symbol="×" backgroundColor="#ff8b00" />

          <CalculatorButton symbol="4" backgroundColor="#474747" />
          <CalculatorButton symbol="5" backgroundColor="#474747" />
          <CalculatorButton symbol="6" backgroundColor="#474747" />
          <CalculatorButton symbol="−" backgroundColor="#ff8b00" />

          <CalculatorButton symbol="1" backgroundColor="#474747" />
          <CalculatorButton symbol="2" backgroundColor="#474747" />
          <CalculatorButton symbol="3" backgroundColor="#474747" />
          <CalculatorButton symbol="+" backgroundColor="#ff8b00" />

          <CalculatorButton symbol="+/−" backgroundColor="#474747" />
          <CalculatorButton symbol="0" backgroundColor="#474747" />
          <CalculatorButton symbol="," backgroundColor="#474747" />
          <CalculatorButton symbol="=" backgroundColor="#ff8b00" />
        </div>

      </div>
    </div>
  )
}

export default App