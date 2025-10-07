import React from 'react'
import '../styles/detail.css'

const Detail = () => {
  return (
    <div className='detail'>
        <div className="item-detail item-image">
           <img src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Activemarker2.PNG" alt="theory of computation" srcset=""/>
        </div>
        <div className="item-specification">
            <div className="item-detail title">Theory of computation</div>
            <div className="item-detail description">
            The Theory of Computation is a branch of computer science and mathematics that focuses on understanding the fundamental capabilities and limitations of computational systems. It explores how problems can be solved using algorithms and machines, particularly focusing on different classes of computational models, such as finite automata, Turing machines, and formal grammars. Key concepts include computational complexity, decidability, and computability. The theory categorizes problems into solvable and unsolvable, and investigates the efficiency of algorithms. It provides a theoretical foundation for areas like programming language design, artificial intelligence, cryptography, and more, helping in understanding the limits of what can be computed.
            </div>
            <div className="item-detail rating">⭐⭐⭐⭐</div>
            <div className="item-detail author">Alan Turing</div>
            <div className="item-detail downloaded">400 ⏬</div>
        </div>
    </div>
  )
}

export default Detail