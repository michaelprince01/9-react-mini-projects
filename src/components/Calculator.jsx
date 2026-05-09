import { useState } from 'react';
import { evaluate } from 'mathjs';
import '../styles/calculator.css';

const Calculator = () => {
  const [inputValue, setInputValue] = useState('');

  const display = (value) => setInputValue(inputValue + value);
  const calculate = () => {
    try {
      setInputValue(String(evaluate(inputValue)));
    } catch (error) {
      setInputValue(error);
    }
  };
  const backspace = () => {
    setInputValue(inputValue.slice(0, -1));
  };
  const clear = () => setInputValue('');

  return (
    <form className='calculator' name='calc'>
      <input type='text' className='value' value={inputValue} readOnly />

      {/* Row 1 */}
      <span className='num clear' onClick={() => clear()}>
        AC
      </span>
      <span onClick={() => backspace()}>&larr;</span>
      <span onClick={() => display('%')}>%</span>
      <span onClick={() => display('/')}>&divide;</span>

      {/* Row 2 */}
      <span onClick={() => display('7')}>7</span>
      <span onClick={() => display('8')}>8</span>
      <span onClick={() => display('9')}>9</span>
      <span onClick={() => display('*')}>&times;</span>

      {/* Row 3 */}
      <span onClick={() => display('4')}>4</span>
      <span onClick={() => display('5')}>5</span>
      <span onClick={() => display('6')}>6</span>
      <span onClick={() => display('-')}> &minus;</span>

      {/* Row 4 */}
      <span onClick={() => display('1')}>1</span>
      <span onClick={() => display('2')}>2</span>
      <span onClick={() => display('3')}>3</span>
      <span className='plus' onClick={() => display('+')}>
        +
      </span>

      {/* Row 5 */}
      <span className='zero' onClick={() => display('0')}>
        0
      </span>
      <span onClick={() => display('.')}>.</span>
      <span className='num equal' onClick={() => calculate()}>
        =
      </span>
    </form>
  );
};
export default Calculator;
