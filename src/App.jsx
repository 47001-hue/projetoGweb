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

import './App.css'

export default function App() {

  return (
    <>
    <main>
      <section>
        <div>
          <div>
            <img src={gustavo} alt="foto do usuario" />
            <div>
              <p>Welcome</p>
              <p>Gustavo Web</p>
            </div>
            </div>
          <img src={sino} alt="sino de notificação" />
        </div>
      </section>

      <section>
        <img src="" alt="tenis para basquete" />
        <img src="" alt="tenis casual" />
      </section>

      <section>
        <img src={nike} alt="logo nike" />
        <img src={adidas} alt="logo adidas" />
        <img src={puma} alt="logo puma" />
        <img src={newBalance} alt="logo new balance" />
      </section>

      <section>
        <div>
          <h2>Air Jordan 4</h2>
          <p>Men's Shoes</p>
          <p>$170</p>
          <img src="" alt="tenis air jordan 4" />
        </div>
      </section>

      <nav>
        <img src={home} alt="tela inicial" />
        <img src={lupa} alt="pesquisa" />
        <img src={carrinho} alt="carrinho" />
        <img src={favoritos} alt="favoritos" />
      </nav>
    </main>
    </>
  )
}
