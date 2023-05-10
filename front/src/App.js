import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/main/home.page';
import HomeForumComponent from './pages/forum/home.page';
import NotLoggedPage from './pages/main/notLogged.page';
import ZetRulePage from './pages/zet/rules.page';
import ForumByUuidPage from './pages/forum/uuid.page';
import CreateForumPage from './pages/forum/create.page';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/forum" element={<HomeForumComponent />} />
        <Route path="/forum/:uuid" element={<ForumByUuidPage />} />
        <Route path="/forum/create" element={<CreateForumPage />} />
        <Route path="/user/disconnected" element={<NotLoggedPage />} />
        <Route path="/zet/rules" element={ZetRulePage} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
