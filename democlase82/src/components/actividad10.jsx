import { useState, useEffect } from "react";

export function Actividad10(){

const [cargando, setCargando] = useState(true);

useEffect(() => {
    setTimeout(() => {
    setCargando(false)
  }, 2000);
}, []);

return(
    <div>
       
       {cargando ? "Cargando datos..." : "Datos cargados correctamente"}
            
    </div>
);

};