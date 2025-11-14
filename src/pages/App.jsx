import { useState } from 'react'
import '../styling/main.css'
import '../styling/app.css'
import cheeseburger from '../images/cheeseburger.png'
import settings from '../images/settings.png'
import menu from '../images/buttom-menu.png'
import home from '../images/home.png'
import user from '../images/user.png'
import comment from '../images/comment.png'
import heart from '../images/heart.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <h1>Foodgo</h1>
        <h2>Order your favourite food!</h2>
      </header>


      <main>
        <div className='search_bar'>
          <input type="text" />
          <img src={settings} alt="" />
        </div>

        <div className='produkter'>
          <section className='produkt'>
            <figure>
              <img src={cheeseburger} alt="" />
              <figcaption>
                <h3>Cheeseburger</h3>
                <p>Wendy's Burger</p>
              </figcaption>
            </figure>
          </section>

          <section className='produkt'>
            <figure>
              <img src={cheeseburger} alt="" />
              <figcaption>
                <h3>Hamburger</h3>
                <p>Veggire Burger</p>
              </figcaption>
            </figure>
          </section>

          <section className='produkt'>
            <figure>
              <img src={cheeseburger} alt="" />
              <figcaption>
                <h3>Hamburger</h3>
                <p>Chiken Burger</p>
              </figcaption>
            </figure>
          </section>

          <section className='produkt'>
            <figure>
              <img src={cheeseburger} alt="" />
              <figcaption>
                <h3>Hamburger</h3>
                <p>Fried Chiken Burger</p>
              </figcaption>
            </figure>
          </section>
        </div>

      </main>


      <footer className='menu-list'>
        <ul className='menu-left'>
          <li>
            <img src={home} alt="" />
          </li>
          <li>
            <img src={user} alt="" />
          </li>
        </ul>

        <ul className='menu-right'>
          <li>
            <img src={comment} alt="" />
          </li>
          <li>
            <img src={heart} alt="" />
          </li>
        </ul>
      </footer>
    </>
  )
}

export default App
