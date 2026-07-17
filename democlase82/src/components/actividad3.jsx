import { useState } from "react";

export function Actividad3(){

const [texto, setTexto] = useState("");

return(
    <div>
        <input type="text" 
        value={texto}
        placeholder="Aqui tu parrafo..."
        onChange={(evento)=> setTexto(evento.target.value)}/>
        <p>{texto}</p>        

    </div>
)

}