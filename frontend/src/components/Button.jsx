import React from "react";
import './Button.css'
function Button({children,type,disabled, onClick}){
    

    return(
        <div>
           <button
           disabled={disabled}
           onClick={onClick}
           type={type}>
            {children}
           </button>
        </div>
    );
}

export default Button;
