import React, { useState } from 'react';

function DynamicInput() {
  const [name, setName] = useState('');

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return(

    <div>

        <label htmlFor="">nombre;</label>

        <input type="text" 
        value={name}
        onChange={handleChange}
        placeholder='escribe tu nombre' />

        <p>hola , {name || 'luis'}</p>


    </div>
   
   

    
  );
}

  export default DynamicInput;

