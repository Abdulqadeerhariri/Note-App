import React from 'react'

const Card = (props) => {
    return (
        <div className="card">
            <h1>{props.userName} {props.lastName}</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque, hic odio repudiandae quod pariatur.</p>
            <button>View Profile</button>
        </div>
    )
}

export default Card