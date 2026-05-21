import logo from './logo.svg';
import './App.css';
import Calci from './Strings/Calci';
import Ticket from './Strings/Ticket';
import Toll from './Strings/Toll';
import Emi from './Strings/Emi';
import Eb from './Strings/Eb';
import String from './Strings/String';
import Find from './Strings/Find@';
import Change from './Strings/Change';
import Space from './Strings/Space';
import Slice from './Strings/Slice';
import Palindrome from './Strings/Palindrome';
import Upper from './Strings/Upper';
import Indexof from './Strings/Indexof';
import Occur from './Strings/Occur';
import Task1 from './Arrays/Task1';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Students from './Routes/Students';
import StudentDetails from './Routes/StudentDetails';
import Product from './Routes/Product';
import ProductDetails from './Routes/ProductDetails';
import CourseDetails from './Routes/CourseDetails';
import Product1 from './Routes/Product1';
import ProductDetail1 from './Routes/ProductDetail1';
import Create from './Forms/Create';




function App() {
  return (
    <div className="App">
     {/* <Calci/>
     <Ticket/>
     <Toll/>
     <Emi/>
     <Eb/> */}
  {/* <BrowserRouter>
  <Routes>
    <Route path="/click" element={<Calci/>}/>
    <Route path="/string" element={<String/>}/>
  </Routes>
  </BrowserRouter> */}
      
      {/* <BrowserRouter>
        <Routes>
          <Route path="/students"  element={<Students/>}></Route>
          <Route path="/students/:id" element={<StudentDetails/>}></Route>
        </Routes>
      </BrowserRouter> */}
      
       {/* <BrowserRouter>
       <Routes>
        <Route path="/" element={<Product/>}></Route>
        <Route path='/products' element={<Product/>}></Route>
        <Route path='/product:name' element={<ProductDetails/>}></Route>
       </Routes>
       </BrowserRouter> */}

       {/* <BrowserRouter>
         <Routes>
          <Route path='/course/:courseName/:trainer' element={<CourseDetails/>}></Route>
         </Routes>
       </BrowserRouter> */}

        <BrowserRouter>
         <Routes>
          <Route path='/' element={<Product1/>}></Route>
          <Route path='/product/:id' element={<ProductDetail1/>}></Route>
         </Routes>
       </BrowserRouter>

       <BrowserRouter>
       <Routes>
        <Route path='/form' element={<Create/>}></Route>
       </Routes>
       </BrowserRouter>

    {/* <Find/>
    <Change/>
    <Space/>
    <Slice/>
    <Palindrome/>
    <Upper/>
    <Indexof/>
    <Occur/>
    <Task1/> */}
    </div>
  );
}

export default App;
