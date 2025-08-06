import Page1 from './Page01_Data/Page1'
import Page2 from './Page02_Data/Page2'
import Page3 from './Page03_Data/Page3'
import './Page02_Data/Styles/Search.css'
import { BrowserRouter as Router, Link, Routes, Route, Switch, BrowserRouter, link } from 'react-router-dom';
import Navbar from './Page01_Data/COMPONENTS/Navbar';
import './Page01_Data/styles/Navbar.css'

function App() {
  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/Search" element={<Page2 />} />
          <Route path="/Hotels" element={<Page3 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
