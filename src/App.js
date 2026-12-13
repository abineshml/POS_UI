import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import { ToastContainer } from "react-toastify";
import { Provider } from 'react-redux';
import store from './App/store';

import ItemRegister from './pages/ItemRegister';
import ItemEntry from './pages/ItemEntry';
import UpdateItem from './pages/UpdateItem';

import SupplierRegister from './pages/SupplierRegister';
import SupplierEntry from './pages/SupplierEntry';
import UpdateSupplier from './pages/UpdateSupplier';

import PurchaseOrder from './pages/PurchaseOrder';
import Transaction1 from './pages/Transaction1';
import Transaction2 from './pages/Transaction2';

import StudentRegister from './pages/Samplegrid';
import Stock from './pages/Stock';
import ViewPage from './pages/ViewPage';
import Sales from './pages/Sales';
import Login from './pages/Login';

import Navbar from './components/Navbar';
import AddStock from './pages/Addstock';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="App">

          <Routes>
            <Route path="/Login" element={<Login />} />

            <Route path="/" element={<Navigate to="/ItemRegister" />} />

            <Route path="*" element={
              <>
                <Navbar />

                <Routes>
                  <Route path="/ItemRegister" element={<ItemRegister />} />
                  <Route path="/ItemEntry" element={<ItemEntry />} />
                  <Route path="/UpdateItem/:ItemName" element={<UpdateItem />} />

                  <Route path="/SupplierRegister" element={<SupplierRegister />} />
                  <Route path="/SupplierEntry" element={<SupplierEntry />} />
                  <Route path="/UpdateSupplier/:name" element={<UpdateSupplier />} />

                  <Route path="/PurchaseOrder" element={<PurchaseOrder />} />
                  <Route path="/Transaction1" element={<Transaction1 />} />
                  <Route path="/Transaction2" element={<Transaction2 />} />

                  <Route path="/StudentRegister" element={<StudentRegister />} />
                  <Route path="/Stock" element={<Stock />} />
                  <Route path="/ViewPage/:billId" element={<ViewPage />} />
                  <Route path="/Sales" element={<Sales />} />
                    <Route path="/AddStock" element={<AddStock />} />
                </Routes>
              </>
            } />
          </Routes>

          <ToastContainer />

        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;