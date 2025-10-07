import React,{useState,useEffect} from 'react'
import Card from '../pages/card'
import '../styles/bookmenu.css'

const BookMenu = () => {
    const [books, setBooks] = useState([]);
        useEffect(() => {
            fetch('/data.json')
                .then((response) => response.json())   
                .then((data) => {
                    console.log(data)
                    setBooks(data)
                })        
                .catch((error) => console.error('Error fetching data:', error));
            }, []);
    return (
    <div className='book-menu'>
        {books.map((book) => (
            <Card key={book.id} data = {book}/>
        ))}

    </div>
  )
}

export default BookMenu