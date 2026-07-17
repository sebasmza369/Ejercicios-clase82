import { useState } from "react";

export function Actividad4(){

const [color, setColor] = useState("");

return(
    <div>
          <h2>Selecciona un botón</h2>
          <button onClick={() => setColor("Rojo")}>Rojo</button>
          <button onClick={() => setColor("Azul")}>Azul</button>
          <button onClick={() => setColor("Verde")}>Verde</button>
          {color && <p> El color seleccionado es: {color}</p>}

    </div>
)

}