import { useState } from "react";

function PasswordToggle(){
    const [showPassword, setShowPassword]= useState(false);
    const password='123456';

    const togglePassword= ()=>{
        setShowPassword(!showPassword);
    };

    return(
        <>
        <p>
            mi contrasena es:{showPassword ? password:'******'}
        </p>

        <button onClick={togglePassword}>
            {showPassword ? 'ocultar contrasena': 'mostrar contrasena'}
        </button>
        
        </>
    );

}

export default PasswordToggle;