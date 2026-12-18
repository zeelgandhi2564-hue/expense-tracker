import './App.css';
import LG from "./pages/Lg.js";
import Dashboard from "./pages/Dashboard.js";
import { Route, Routes } from 'react-router-dom';
import Register from './pages/Register.js'; 
import Addtransaction from './pages/Add-transaction.js';
import Transactionhistory from './pages/Thistory.js'; 
import Analytics from './pages/Analytics.js';

function App(){
  return (
    <>
    <div className='flex'>
   
    <Routes>
      {<Route path="login" element={<LG />} />}
      <Route path="/dashboard" element={<Dashboard />} /> 
      <Route path="/register" element={<Register />} />
      <Route path="/add-transaction" element={<Addtransaction />} />
      <Route path="/transactionhistory" element={<Transactionhistory />} />
       <Route path="/analytics" element={<Analytics />} />
    </Routes>
    </div>
    </>
  );
}

export default App;
