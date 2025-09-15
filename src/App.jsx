import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserList from './components/UserList';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <UserList />
    </div>
  );
}

export default App;


