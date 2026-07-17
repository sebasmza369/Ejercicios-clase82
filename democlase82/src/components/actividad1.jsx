import { useState } from "react";

function Actividad1(){
    const [contador, setContador] = useState(0);

    return(
        <section>
            <h2>Actividad 1: Contador simple</h2>
            <p>{contador}</p>
            <button onClick={() => setContador(contador + 1)}>Sumar</button>
            <button onClick={() => setContador(contador - 1)}>Restar</button>
        </section>
    )


}
export default Actividad1;