
import './App.css'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { increment, decrement, reset } from './feature/counter/CounterSlice';


function App() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch();
  function handleIncrement() {
    console.log('increment');
    dispatch(increment());
  }

  function handleDecrement() {
    console.log('decrement');
    dispatch(decrement());

  }
  function handleRest() {
    console.log('reset');
    dispatch(reset());
  }

  return (
    <div>
      <h2>React Redux</h2>
      <button onClick={handleIncrement}>+</button>
      <span>{count}</span> 
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleRest}>Reset</button>
    </div>
  )
}

export default App
