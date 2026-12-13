import React from 'react'

// export default function Navi(props) {
//     return (
//         <div style={{backgroundColor:'red'}}>
//             <h2>Navi Component</h2>
//             <h1>Name data {props.name}</h1>
//             <h1>Age data {props.age}</h1>
//             <h3 style={{ color: "springgreen" }}>Special menu</h3>
//         </div>
//     )
// }

import "./Navi.css";

export default function Navi({ name, age,data }) {

    console.log(data);
    return (
        <div style={{ backgroundColor: 'red' }}>
            <h2>Navi Component</h2>
            <h1 className='title'>Name data {name}</h1>
            <h1>Age data {age}</h1>
            <h1>Data is {data}</h1>
            <h3 style={{ color: "springgreen" }}>Special menu</h3>
        </div>
    )
}
