import './App.css'
import EmployeeComponent from './components/EmployeeComponent';
import FooterComponet from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HelloWorld from './HelloWorld';
import { BrowserRouter ,Routes ,Route } from 'react-router-dom';
function App() {
  return (
    <>
<BrowserRouter>
    <HeaderComponent/>
    <Routes>
        {/* http://localhost:5173 */}
        <Route path='/' element={<ListEmployeeComponent />} />
        {/* http://localhost:5173/employees */}
        <Route path='/employees' element={<ListEmployeeComponent />} />
        <Route path='/add-employee' element={<EmployeeComponent/>} />
        <Route path='/edit-employee/:id' element={<EmployeeComponent/>} />
      
      </Routes>
      <FooterComponet/>
      </BrowserRouter>
    </>
  );
}

export default App;
