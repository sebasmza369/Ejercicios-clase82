import { useState } from "react";

function Actividad2() {

const [mostrar, setMostrar] = useState(false);

return(

    <section>

    <h2>Actividad 2: Mostrar y ocultar información</h2>

    <button onClick={() => setMostrar(!mostrar)}>
     {mostrar ? "Ocultar informacion" : "Mostrar información"}
    </button>

    {mostrar && <p>Este es el texto secreto que acabás de revelar. ¡Buen trabajo!</p>}    

     </section>

);

}
export default Actividad2;