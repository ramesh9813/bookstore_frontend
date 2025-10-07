import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Use Routes instead of Switch
import Main from './component/Main';
import Detail from './component/Detail';

const StoreRouter = () => {
  return (
    <Router>
        <Routes> 
            <Route path="/" element={<Main />} />
            <Route path="/detail" element={<Detail />} />
        </Routes>
    </Router>
  )
}

export default StoreRouter;
