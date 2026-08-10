import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import Input from '../components/Input'
import Button from '../components/Button'
import './Login.css'

function Login(){
    const [username, setUsername] = useState("");
    const [pass, setPass] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [usernameError, setUsernameError] = useState('');
    const [passError, setPassError] = useState('');
    const navigate = useNavigate();

async function handleSubmit(e){
    e.preventDefault();
    setUsernameError('');
    setPassError('');
   
    let errorFound = false;
    if(!username.trim()){
        setUsernameError('Username required');
        errorFound = true;
    }
    if(!pass.trim()){
        setPassError('Password required');
        errorFound = true;
    }
    if (errorFound) return;
    
    setIsLoading(true);
try{
    const response = await fetch("http://127.0.0.1:8000/api/login/",{
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        username: username,
        password: pass,
    }),
});
    const data = await response.json();
    if(response.ok){
    localStorage.setItem("accessToken", data.access);
    localStorage.setItem("refreshToken", data.refresh);

    navigate("/dashboard")
    }else{
        setPassError(data.message);
    }
} catch(error){
    setPassError("Unable to connect to the server.")
} finally {
    setIsLoading(false);
}


};

    return(
        
        <form onSubmit={handleSubmit}>
            <h1>LOGIN</h1>
            
            {usernameError && (<p>⚠️{usernameError}</p>
      )}
            {passError && (<p>⚠️{passError}</p>
      )}
        <div className="input-container">   
           <div>
                <Input 
                label = "Username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}/>
           </div>

           <div>
                <Input 
                label="Password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                disabled={isLoading} />
            </div>
         
           <div>
                <Button
                type="submit"
                disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </Button>
           </div>
        </div>   
        </form>
    );
}

export default Login;