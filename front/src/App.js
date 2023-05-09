import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/main/home.page';
import HomeForumComponent from './pages/forum/home.page';
import NotLoggedPage from './pages/main/notLogged.page';
import ZetRulePage from './pages/zet/rules.page';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/forum" element={<HomeForumComponent />} />
        <Route path="/user/disconnected" element={<NotLoggedPage />} />
        <Route path="/zet/rules" element={ZetRulePage} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
