import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Help from './components/Help';
import Home from './components/Home';

export const App = () => {
    return (
        <BrowserRouter>
            <Header/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/help' element={<Help/>}/>
            </Routes>
        </BrowserRouter>
    );
};
