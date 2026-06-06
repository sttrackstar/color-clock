import { format } from 'date-fns';
import './App.css';

function App() {
  const currentDateTime = new Date();

  return (
    <div className="App">
      <div className="clock">
        <h1>Color Clock</h1>
        <p className="display-time">
          {format(currentDateTime, 'EEEE, MMMM dd, yyyy - hh:mm:ss a')}
        </p>
      </div>
    </div>
  );
}

export default App;