import React from 'react'
import '../style.css';

const HeroService = () => {
  return (
    <div className='services-dropdown'>
      <div className="card pink">
        <h3>Design.</h3>
        <p>Handcraft the user experience.</p>
      </div>
      <div className="card blue">
        <h3>Technology.</h3>
        <p>Leverage the power of code.</p>
      </div>
      <div className="card purple">
        <h3>Marketing.</h3>
        <p>Creative strategies for brands.</p>
      </div>
    </div>
  )
}

export default HeroService
