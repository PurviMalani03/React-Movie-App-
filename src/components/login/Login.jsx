import { useState }  from "react";
import './Login.css';  
export default function Login({onLogin}) {
    const [username, setUsername]= useState('');
    const handleSubmit=()=>{
        if(username) { onLogin(username)} }
        return(
            <div className="login-container">
                <div className="login-card">
                    <h1 className="login-title">Movie Night</h1>
                    <input className="login-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your name"></input>
                    <button className="login-button" onClick={handleSubmit}>Submit</button>
                </div>
            </div>
        )
}
