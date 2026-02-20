import React from 'react'
import {bancos} from './assets/bancos.js'

function Tercer() {
  return (
    <div>
        <h1>Lista de Bancos internacionales</h1>
        <ul>
        {bancos.map((a) => (
            <li key={a.id}>
            {a.id} — {a.name} —{a.country}
            </li>
        ))}
        </ul>
    </div>
  )
}

export default Tercer