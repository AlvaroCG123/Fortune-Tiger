  import { useState } from 'react'
  import './App.css'

  function App() {
    const [dado1, setDado1] = useState(6)
    const [dado2, setDado2] = useState(6)

    function sorteio1(){
      const num1 = Math.floor(Math.random() * 7)

      if(num1 < 1 || num1 > 6){
        return
      }else{
        setDado1(num1)
      }

      const num2 = Math.floor(Math.random() * 7)

      if(num2 < 1 || num2 > 6){
        return
      }else{
        setDado2(num2)
      }
    }
    return (
      <>
      <div className='hr'></div>
      <header>
        <img className='logo' src="tigrinho.png" alt="" />
        <h1>Fortune Tiger</h1>
        <img className='otralogo' src="tigris.png" alt="" />
      </header>
      <div className='hr'></div>
      <main>
        <section className='sec1'>
          <div className="dados">
          <div className="dado1">{`${dado1}`}</div>
          <div className="dado2">{`${dado2}`}</div>
          </div>
          <button onClick={sorteio1}>Jogar os Dados!</button>
        </section>
        <div className="hr"></div>
        <section className='regrasSec'>
          <h3>Regras</h3>
          <div className='escritas'>
            <p>7 ou 11: Você Vence</p>
            <p>2, 3 ou 12: Você Perde</p>
            <p>Outro valor: Jogo Continua</p>
          </div>
        </section>
      </main>
      </>
    )
  }

  export default App
