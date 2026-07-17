
import { useEffect } from "react";

export function Actividad7(){



useEffect(() => {
    console.log("El componente se cargo");
}, []);

return(
    <div>
        <h1>Hey dude</h1>
    </div>
);

}