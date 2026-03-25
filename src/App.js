import logo from './logo.svg';
import './App.css';
import LoginPage from './Page/LoginPage';
import DashBoard from './Page/DashBoard';
import { Route, Routes } from 'react-router-dom';
import DashBoardLayout from './Layouts/DashBoardLayout';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/home' element={<DashBoardLayout/>}>
          <Route index element={DashBoard}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
