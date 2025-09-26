import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Likes from './Likes'
import ControleNota from './ControleNota'
import Votacao from './Votacao'
import Carrinho from './Carrinho'
import ConversorTemperatura from './ConversorTemperatura'
import BarraProgresso from './BarraProgresso'


function App() {
 
  return (
    <>
      <Likes />

      <h1>---------------------------</h1>

      <ControleNota />

      <h1>---------------------------</h1>

      <Votacao />

      <h1>---------------------------</h1>

      <Carrinho />
      
      <h1>---------------------------</h1>

      <ConversorTemperatura />

      <h1>---------------------------</h1>

      <BarraProgresso />
    </>
  )

}

export default App
