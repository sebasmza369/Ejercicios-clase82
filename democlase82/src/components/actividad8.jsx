import { useState } from "react";
import { useEffect } from "react";

export function Actividad8(){

const [segundos, setSegundos] = useState(0);

useEffect(() => {
  setTimeout(() => {
    setSegundos((valorAnterior) => valorAnterior + 1)
  }, 1000);
}, [segundos]);

return(
    <div>
        <h2>Temporizador:</h2>
        <p>{segundos}</p>
    </div>
);

}