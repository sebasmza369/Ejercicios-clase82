import { useState } from "react";

export function Actividad5(){

const [contador, setContador] = useState(0);

return(
    <div>
        <h2>¡Click para sumar!</h2>
        <p>{contador}</p>
        <button onClick={()=> setContador(contador + 1)} disabled = {contador === 10}>
            Sumar
        </button>
        {contador === 10 && <p>¡Has llegado al limite!</p>}
    </div>
);

}