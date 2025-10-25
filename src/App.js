import logo from './LogoBootstrap.png';
import './App.css';
import Noticias from './components/Noticias.js';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <div>
          <h1>Final Fetch</h1>
        </div>
      </header>
      <Noticias />
    </div>
  );
}

export default App;
