
import React from 'react'

interface PracticeProp{
 name: string;
 price: number;
 isSpecial?: boolean;
}

const Practice = ({name, price, isSpecial = false}: PracticeProp) => {
  return (
  <article>

    <h2>
      {name},{isSpecial && <span>⭐</span>}

    </h2>
    <p> {price}</p>
  </article>
  )
}

export default Practice