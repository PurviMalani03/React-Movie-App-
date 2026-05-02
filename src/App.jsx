import { useState, useEffect } from 'react'
import { useRoom} from './hooks/useRoom'
import Login from './components/login/Login'
import Home from './components/home/Home'
import Room from './components/room/Room'
import './App.css'
export default function App(){
  const { room, username, createRoom, joinRoom, addMovie, removeMovie } = useRoom()
  const [screen,setScreen]=useState('login')
  useEffect(() => {
  const savedUser = localStorage.getItem("username");

  if (savedUser) {
    setScreen("home");  // auto login
  }
}, []);
  const handleLogin=(name)=>{
    localStorage.setItem("username", name); 
    setScreen('home')
  }
  const handleCreateRoom=(name)=>{
    createRoom(name);
    setScreen('room')
  }
  const handleJoinRoom=(code , name)=>{
    joinRoom(code, name);
    setScreen('room')

  }
  const handleLeave=()=>{
    setScreen('home')
  }
  if(screen === 'login') {
  return <Login onLogin={handleLogin} />}
  if(screen === 'home'){
    return <Home onCreateRoom={handleCreateRoom} onJoinRoom={handleJoinRoom} />
  }
  if(screen === 'room') {
   
    return <Room room={room} username={username} onAddMovie={addMovie} onLeave={handleLeave}  onRemoveMovie={removeMovie}    />
}
 

}
