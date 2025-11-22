import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from './Components/Home';
import Navb from './Components/Navb';
import Createres from './Components/Createres';
import Resumeview from './Components/Resumeview';
import Viewres from './Components/Viewres';
import Resumedit from './Components/Resumedit';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={[<Navb/>,<Home/>]} />
        <Route path='/create-resume' element={[<Navb/>,<Createres/>]} />
        <Route path='/view-resume' element={[<Navb/>,<Resumeview/>]} />
        <Route path='/viewres/:id' element={[<Navb/>,<Viewres/>]} />
        <Route path='/editres/:id' element={[<Navb/>,<Resumedit/>]} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
