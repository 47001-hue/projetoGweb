import carrinho from './assets/carrinho.png'
import favoritos from './assets/heart.png'
import home from './assets/home.png'
import lupa from './assets/lupa.png'
import sino from './assets/sino.png'

import adidas from './assets/logos/adidas-logo.png'
import nike from './assets/logos/Nike-Logo.png'
import newBalance from './assets/logos/new-balance-logo.png'
import puma from './assets/logos/PUMA-Logo.png'

import gustavo from './assets/gustavow.jpg'

import airmax from "./assets/tenis/airmax1.jpg"
import running from "./assets/tenis/running.jpg"
import jordan11 from "./assets/tenis/jd11.webp"
import jordan1 from "./assets/tenis/jd1.webp"

import './App.css'

export default function App() {

  return (
    <>
    <main>
      <header className='header'>
        <div className='header-container'>
          <div className='usuario'>
            <img src={gustavo} alt="foto do usuario" />
            <div className='usuario-inf'>
              <p>Welcome</p>
              <p style={{fontWeight: 600, fontSize: "1.2em"}}>Gustavo Web</p>
            </div>
          </div>
          <img src={sino} alt="sino de notificação" className='notificacao'/>
        </div>
      </header>

      <section className='destaques'>
        <img src={airmax} alt="tenis para basquete" />
        <img src={running} alt="tenis casual" />
      </section>

      <section className='marcas'>
        <div className='marca-item'><img src={nike} alt="logo nike" /></div>
        <div className='marca-item'><img src={adidas} alt="logo adidas" /></div>
        <div className='marca-item'><img src={puma} alt="logo puma" /></div>
        <div className='marca-item'><img src={newBalance} alt="logo new balance" /></div>
      </section>

      <section className='principal'>
        <div className='tenis'>
          <h2>Air Jordan 4</h2>
          <p>Men's Shoes</p>
          <p>$170</p>
          <img src={jordan11} alt="tenis air jordan 4" />
        </div>

        <div className='tenis'>
          <h2>Air Jordan 1</h2>
          <p>Men's Shoes</p>
          <p>$170</p>
          <img src={jordan1} alt="tenis air jordan 4" />
        </div>
      </section>

      <nav className='navegacao'>
        <img src={home} alt="tela inicial" />
        <img src={lupa} alt="pesquisa" />
        <img src={carrinho} alt="carrinho" />
        <img src={favoritos} alt="favoritos" />
      </nav>
      <div style={{height: "80px"}}></div>
    </main>
    </>
  )
}
