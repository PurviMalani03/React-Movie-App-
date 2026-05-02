//import './Home.css'

    //export default function Home({ onCreateRoom, onJoinRoom }){
    //return(
    //<div>
       //<h2>who you watchin with?</h2>
      // <button onClick={onCreateRoom(name)}>creat room</button>
       //<button onClick={onJoinRoom(code,name)}>Join Room</button>
    //</div>
    //)
//}
import { useState, useEffect } from "react";
import './Home.css';

export default function Home({ onCreateRoom, onJoinRoom }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [rooms, setRooms] = useState([]);
  useEffect(() => {
  const storedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
  setRooms(storedRooms);
}, []);

  return (
    <div className="home-container">
      <h2 className="home-title">who you watchin with?</h2>

      <div className="home-form">
        <input
          className="home-input"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <button className="home-button" onClick={() => {
            onCreateRoom(name);

            const updatedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
            setRooms(updatedRooms);
            }}>
            Create Room
        </button>

        <br /><br />

        <input
          className="home-input"
          placeholder="Enter room code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button className="home-button" onClick={() => {
              onJoinRoom(code, name);

              const updatedRooms = JSON.parse(localStorage.getItem("rooms")) || [];
              setRooms(updatedRooms);
            }}>
             Join Room
          </button>
      </div>

      <h3 className="room-list-title">Existing Rooms</h3>

      <div className="room-list">
        {rooms.map((room) => (
          <div className="room-card" key={room.code}>
            <p><b>{room.name}</b></p>
            <p>Code: {room.code}</p>

            <button
              onClick={() => onJoinRoom(room.code, name || "Guest")}
            >
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
