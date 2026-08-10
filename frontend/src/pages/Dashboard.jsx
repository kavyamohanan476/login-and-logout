import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import './Dashboard.css'

export default function Dashboard(){

    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    function handleLogout(){
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        navigate('/')
    }

    async function getProfile(){
        const token = localStorage.getItem("accessToken");
        const response = await fetch("http://127.0.0.1:8000/api/profile/",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
        const data = await response.json();
        if(response.ok){
            setProfile(data);
        } else{
            console.error(data)
        }
    }
    return(
        <div>
            <h1>Welcome</h1>
            <div className="dashboard-buttons">
                <Button onClick={handleLogout}>
                    LOGOUT
                </Button>

                <Button onClick={getProfile}>
                    Get Profile
                </Button>
            </div>
            
            {/* {profile && (     */}
                <div>
                    <h2>{profile?.username}</h2>
                    <p>{profile?.email}</p>
                </div>

        </div>
    )
}