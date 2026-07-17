import { useState } from "react";
import { useEffect } from "react";

export function Actividad6(){

const [contador, setContador] = useState(0);

useEffect(() => {
  document.title = `Contador: ${contador}`;
}, [contador]);

return(
    <div>
         <h2>Contador con useEffect</h2>
            <p>{contador}</p>
            <button onClick={() => setContador(contador + 1)}>Sumar</button>
            
    </div>
);

}