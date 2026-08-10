import React from "react";
import './Input.css'

function Input({label,type,value,onChange,placeholder,disabled}){
    

    return(
        <div className="input-group-wrapper">
            {label && <label style={{ display: 'block', marginBottom: '5px' }}>{label}</label>}
            <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
             />
        </div>
    )
};

export default Input;