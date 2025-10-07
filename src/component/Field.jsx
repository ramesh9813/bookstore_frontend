import React,{useState,useEffect} from 'react'
import CardCat from '../pages/CardCat'
import '../styles/field.css'

const Field = () => {
    const [fields, setFields] = useState([]);
        useEffect(() => {
            fetch('/field.json')
                .then((response) => response.json())   
                .then((data) => {
                setFields(data)
                console.log(data)
                })        
                .catch((error) => console.error('Error fetching data:', error));
            }, []);
  return (
    <div className='field'>
        {fields.map((field, index) => (
                <CardCat key={index} data={field} />
            ))}
    </div>
  )
}

export default Field