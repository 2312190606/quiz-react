import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginView from './components/LoginView';
import UserView from './components/UserView';
import QuestionView from './components/QuestionView';
import './App.css';

// 路由守卫组件
const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  return isLoggedIn ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginView />} />
        <Route path="/user" element={
          <PrivateRoute>
            <UserView />
          </PrivateRoute>
        } />
        <Route path="/question" element={
          <PrivateRoute>
            <QuestionView />
          </PrivateRoute>
        } />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;