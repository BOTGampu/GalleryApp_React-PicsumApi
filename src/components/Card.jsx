import React from 'react'

function Card(props) {
  return (
    <div>
        <a href={props.elem.url} target='_blanck'>
         <div className='h-40 overflow-hidden '>
        <img className='h-full w-full object-cover object-center rounded' src={props.elem.download_url} alt="#" />
      </div>
      <h3 className='font-bold text-md'>{props.elem.author}</h3>
       </a>
    </div>
  )
}

export default Card