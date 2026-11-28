import React from 'react'
import { Link } from 'react-router'

const Home = ({ role = 'customer' }) => {
  const isAdmin = role === 'admin'

  if (!isAdmin) {
    return (
      <main className="home-page home-page--customer">
        <section className="home-page__welcome home-page__welcome--customer">
          <div className="home-page__welcome-copy">
            <p className="home-page__eyebrow">WELCOME TO CARTIFY</p>
            <h1>Discover something you will love</h1>
            <p>
              Explore a curated collection of quality products and find your
              everyday favorites in one simple shopping experience.
            </p>
            <Link className="home-page__primary-link" to="/usersportal/products">
              Shop now
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="home-page__customer-mark" aria-hidden="true">
            <span>C</span>
          </div>
        </section>

        <section className="home-page__section" aria-labelledby="shopping-title">
          <div className="home-page__section-heading">
            <div>
              <p className="home-page__eyebrow">EXPLORE CARTIFY</p>
              <h2 id="shopping-title">Everything you need, made easy</h2>
            </div>
            <p>Simple shopping from discovery to cart.</p>
          </div>

          <div className="home-page__cards">
            <article className="home-page__card">
              <div className="home-page__card-icon" aria-hidden="true">01</div>
              <h3>Browse products</h3>
              <p>Discover popular items and explore the full Cartify collection.</p>
              <Link to="/usersportal/products">
                View products <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
            <article className="home-page__card">
              <div className="home-page__card-icon" aria-hidden="true">02</div>
              <h3>Know more</h3>
              <p>Read clear product details before choosing your next favorite.</p>
              <Link to="/usersportal/about">
                About Cartify <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
            <article className="home-page__card">
              <div className="home-page__card-icon" aria-hidden="true">03</div>
              <h3>Easy cart</h3>
              <p>Keep your selected products organized and ready for checkout.</p>
              <Link to="/usersportal/carts">
                View cart <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="home-page">
      <section className="home-page__welcome">
        <div className="home-page__welcome-copy">
          <p className="home-page__eyebrow">ADMIN DASHBOARD</p>
          <h1>Welcome to your store</h1>
          <p>
            Manage your catalog and keep your shopping experience running
            smoothly from one place.
          </p>
          <Link className="home-page__primary-link" to="/adminportal/products">
            Browse products
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="home-page__welcome-mark" aria-hidden="true">
          <span> C </span>
        </div>
      </section>

      <section className="home-page__section" aria-labelledby="overview-title">
        <div className="home-page__section-heading">
          <div>
            <p className="home-page__eyebrow">YOUR WORKSPACE</p>
            <h2 id="overview-title">Store overview</h2>
          </div>
          <p>Choose an area to get started.</p>
        </div>

        <div className="home-page__cards">
          <article className="home-page__card">
            <div className="home-page__card-icon" aria-hidden="true">01</div>
            <h3>Product catalog</h3>
            <p>Explore the products in your store and review their details.</p>
            <Link to="/adminportal/products">
              View products <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>
          <article className="home-page__card">
            <div className="home-page__card-icon" aria-hidden="true">02</div>
            <h3>Customer experience</h3>
            <p>Keep product information clear and easy for shoppers to browse.</p>
            <span className="home-page__coming-soon">Storefront tools</span>
          </article>
          <article className="home-page__card">
            <div className="home-page__card-icon" aria-hidden="true">03</div>
            <h3>Stay organized</h3>
            <p>Use your dashboard as a starting point for day-to-day store tasks.</p>
            <span className="home-page__coming-soon">Admin workspace</span>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Home