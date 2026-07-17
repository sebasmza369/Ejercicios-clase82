import { useState, useEffect } from "react";

export function Actividad9(){

const [texto, setTexto] = useState("");

useEffect(() => {
  console.log("El texto cambió");
}, [texto]);

return(
    <div>
        <h2>Contador de caracteres</h2>
        <input type="text"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        />
        <p>{texto.length}</p>
            
    </div>
);

};