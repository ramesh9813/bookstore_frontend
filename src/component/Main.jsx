import React from 'react';
import '../styles/main.css'
import CardSub from '../pages/CardSub';
import BookMenu from './BookMenu';
import Field from './Field';

const Main = () => {
  return (
    <div className='main'>
        <div className="main-content left">
            <Field/>
        </div>
        <div className="main-content middle">
            <BookMenu/>
        </div>
        <div className="main-content right">
            <CardSub/>
        </div>
    </div>
  )
}

export default Main