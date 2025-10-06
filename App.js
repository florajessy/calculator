import './App.css';
import Demo from './Compounds/Demo';
import Login from './Compounds/Login';
import Sign from './Compounds/Sign';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Signin from './Compounds/Signin';
import FirstPage from './Compounds/FirstPage';
import Check from './Compounds/Check';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}></Route>
        <Route path='sign' element={<Sign/>}></Route>
        <Route path='demo' element={<Demo/>}></Route>
        <Route path='sig' element={<Signin/>}></Route>
        <Route path='first' element={<FirstPage/>}></Route>
        <Route path='check' element={<Check/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
