import React from 'react'

function Segundo() {
        const saludo="Hola Mundo"
        function mostrarSaludo(){
            return("FUNCION SALUDO")
        }

  return (
        
    
    <div>Segundo
        {saludo}
        <br/>
        <br/>
        {mostrarSaludo()}

    </div>
  )
}

export default Segundo

