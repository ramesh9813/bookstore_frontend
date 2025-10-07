import React from 'react'
import '../styles/card.css'
import { useNavigate } from 'react-router-dom';

const Card = ({data}) => {
const {title, author, rate,numberOfDownloads } = data;
const navigate = useNavigate();
const handleDetailClick = () => {
    navigate('/detail'); // Navigate to the /detail route
  };

  return (
    <div className='card'>
        <div className="image">Image</div>
        <div className="rating">{rate}⭐</div>
        <div className="title">{title} </div>
        <div className="auth-download">
            <div className="author">{author}</div>
            <div className="download">{numberOfDownloads}⏬</div>
            <div className="buttom detail" onClick={handleDetailClick} >Detail</div>
            <div className="buttom Download">Download</div>
        </div>

  
    </div>
  )
}

export default Card