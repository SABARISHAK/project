import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Nav from './compontant/Nav';
import Home from './compontant/Home';
import Secpage from './compontant/Secpage';
import Threepage from './compontant/Threepage';




function App() {
  return (
    <div className='App_box'>
      <div className="App">
        <Nav />
        <Home />
      </div>
        <Threepage/>
      <Secpage />
    </div>
  );
}

export default App;
