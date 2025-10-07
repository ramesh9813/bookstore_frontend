import React from 'react'
import '../styles/cardcat.css'

const CardCat = ({data}) => {
    const { branch, bookCount } = data;

  return (
    <div className='CardCat'>
        <div className="category-name">{branch}</div>
        <p className='number-of-books'>{bookCount}</p>
    </div>
  )
}

export default CardCat
