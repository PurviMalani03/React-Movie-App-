
// import { useState, useEffect } from "react";

// export const useRoom=()=>{
//     const [room, setRoom] = useState(null);
//     const [username, setUsername] = useState(null);
//     useEffect(() => {
//   const savedUser = localStorage.getItem("username");
//   if (savedUser) {
//     setUsername(savedUser);
//   }
// }, []);
//     useEffect(() => {
//         const savedRoom = JSON.parse(localStorage.getItem('room'));
//         if (savedRoom) {
//             setRoom(savedRoom);
//   }
// }, []);
//     // const createRoom = (name)=>{
//     //     const code = Math.random().toString(36).substring(2, 7).toUpperCase()
//     //     const newRoom={
//     //         code: code,
//     //         name : name,
//     //         movies: [],
//     //         members: [],
//     //         createdAt: new Date().toISOString(),

//     //     }
//     //     localStorage.setItem('room', JSON.stringify(newRoom))
//     //     setRoom(newRoom);
//     //     setUsername(name);
//     //     localStorage.setItem("username", name);
//     // }
//     const createRoom = (name) => {
//   const code = Math.random().toString(36).substring(2, 7).toUpperCase();

//   const newRoom = {
//     code,
//     name,
//     movies: [],
//     members: [name],
//     createdAt: new Date().toISOString(),
//   };

//   const existingRooms = JSON.parse(localStorage.getItem("rooms")) || [];
//   const updatedRooms = [...existingRooms, newRoom];

//   localStorage.setItem("rooms", JSON.stringify(updatedRooms));

//   setRoom(newRoom);
//   setUsername(name);
// };
// //     const joinRoom = (code,name)=>{
// //         const savedRoom = JSON.parse(localStorage.getItem('room'));
        
// //         if(savedRoom && savedRoom.code==code){
// //             const updatedRoom = {...savedRoom , members: [... savedRoom.members, name]}
// //             localStorage.setItem('room', JSON.stringify(updatedRoom))
// //             setRoom(updatedRoom);
// //             setUsername(name);
// //             localStorage.setItem("username", name);
// //         }
// //     }
// //     const addMovie = (movie)=>{
// //         if(room){

// // const updatedRoom = {...room ,movies: [... room.movies, movie]}

// // localStorage.setItem('room', JSON.stringify(updatedRoom))
// //             setRoom(updatedRoom);
           
// //     }
    
// // }
// // const removeMovie = (index) => {
// //   if (room) {
// //     const updatedMovies = room.movies.filter((_, i) => i !== index);

// //     const updatedRoom = { ...room, movies: updatedMovies };

// //     localStorage.setItem("room", JSON.stringify(updatedRoom));
// //     setRoom(updatedRoom);
// //   }
// // };
// const joinRoom = (code, name) => {
//   const rooms = JSON.parse(localStorage.getItem("rooms")) || [];

//   const foundRoom = rooms.find((r) => r.code === code);

//   if (foundRoom) {
//     const updatedRoom = {
//       ...foundRoom,
//       members: [...foundRoom.members, name],
//     };

//     const updatedRooms = rooms.map((r) =>
//       r.code === code ? updatedRoom : r
//     );

//     localStorage.setItem("rooms", JSON.stringify(updatedRooms));

//     setRoom(updatedRoom);
//     setUsername(name);
//   }
// };
// const getAllRooms = () => {
//   return JSON.parse(localStorage.getItem("rooms")) || [];
// };
// return{room,username,joinRoom,addMovie,createRoom,removeMovie,getAllRooms}
// }
import { useState, useEffect } from "react";

export const useRoom = () => {
  const [room, setRoom] = useState(null);
  const [username, setUsername] = useState(null);

  // 🔹 Load saved user + room on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("username");
    const savedRooms = JSON.parse(localStorage.getItem("rooms") || "[]");

    if (savedUser) setUsername(savedUser);

    if (savedRooms.length > 0) {
      setRoom(savedRooms[0]); // load first room (simple for now)
    }
  }, []);

  // 🔹 CREATE ROOM
  const createRoom = (name) => {
    if (!name) return;

    const code = Math.random().toString(36).substring(2, 7).toUpperCase();

    const newRoom = {
      code,
      name,
      movies: [],
      members: [name],
      createdAt: new Date().toISOString(),
    };

    const existingRooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    const updatedRooms = [...existingRooms, newRoom];

    localStorage.setItem("rooms", JSON.stringify(updatedRooms));
    localStorage.setItem("username", name);

    setRoom(newRoom);
    setUsername(name);
  };

  // 🔹 JOIN ROOM
  const joinRoom = (code, name) => {
    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");

    const foundRoom = rooms.find((r) => r.code === code);

    if (foundRoom) {
      const updatedRoom = {
        ...foundRoom,
        members: [...foundRoom.members, name],
      };

      const updatedRooms = rooms.map((r) =>
        r.code === code ? updatedRoom : r
      );

      localStorage.setItem("rooms", JSON.stringify(updatedRooms));
      localStorage.setItem("username", name);

      setRoom(updatedRoom);
      setUsername(name);
    }
  };

  // 🔹 ADD MOVIE
  const addMovie = (movie) => {
    if (!room) return;

    const updatedRoom = {
      ...room,
      movies: [...(room.movies || []), movie],
    };

    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");

    const updatedRooms = rooms.map((r) =>
      r.code === room.code ? updatedRoom : r
    );

    localStorage.setItem("rooms", JSON.stringify(updatedRooms));

    setRoom(updatedRoom);
  };

  // 🔹 REMOVE MOVIE
  const removeMovie = (index) => {
    if (!room) return;

    const updatedMovies = room.movies.filter((_, i) => i !== index);

    const updatedRoom = {
      ...room,
      movies: updatedMovies,
    };

    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");

    const updatedRooms = rooms.map((r) =>
      r.code === room.code ? updatedRoom : r
    );

    localStorage.setItem("rooms", JSON.stringify(updatedRooms));

    setRoom(updatedRoom);
  };

  // 🔹 GET ALL ROOMS
  const getAllRooms = () => {
    return JSON.parse(localStorage.getItem("rooms") || "[]");
  };

  return {
    room,
    username,
    createRoom,
    joinRoom,
    addMovie,
    removeMovie,
    getAllRooms,
  };
};