
// export default function App() {


//   let name = "Step IT Academy";
//   let age = 50;

// // jsx code
//   return (
//     <section>
//       <h1>Hello React Technology</h1>
//       <h1>Hello {name}</h1>
//       <h2>Our academy is {age} years old</h2>
//     </section>
//   )
// }


// import Navi from "./components/Navi";
// import ProductItem from "./components/ProductItem";

// export default function App() {

//   let name = "Elvin IT Academy";
//   let age = 10;

//   // jsx code
//   return (
//     <section style={{
//       backgroundColor: age > 50 ? 'deepskyblue' : 'deeppink',
//       padding: "10px"
//     }}>
//       <Navi age={age} name={name} data={111} />
//       <h3>Hello React</h3>

//     </section>
//   )
// }

/////////////////////////////////

// let product1 = {
//   id: 1,
//   title: 'PS 5',
//   price: 1500
// };

// let product2 = {
//   id: 2,
//   title: 'Iphone 18 Pro Max',
//   price: 3000
// };

// let product3 = {
//   id: 3,
//   title: 'Samsung Galaxy S26',
//   price: 2950
// };

// export default function App() {

//   // jsx code
//   return (
//     <section style={{padding:10,backgroundColor:"lightblue"}}>
//       <hr />

//       <ProductItem product={product1} />
//       <ProductItem product={product2} />
//       <ProductItem product={product3} />

//       <hr />
//     </section>
//   )
// }


// let product1 = {
//   id: 1,
//   title: 'PS 5',
//   price: 1500
// };

// let product2 = {
//   id: 2,
//   title: 'Iphone 18 Pro Max',
//   price: 3000
// };

// let product3 = {
//   id: 3,
//   title: 'Samsung Galaxy S26',
//   price: 2950
// };

// let products = [product1, product2, product3];

// export default function App() {

//   // jsx code
//   return (
//     <section style={{ padding: 10, backgroundColor: "lightblue" }}>
//       <hr />

//       {/* <Navi /> */}

//       {
//         products.map((product) => (
//           <ProductItem key={product.id} product={product} />)
//         )
//       }

//       <hr />
//     </section>
//   )
// }

import styled from "styled-components";

export default function App() {

  let counter = 3;


  let Container = styled.section`
  padding:'10px';
  background-color:${counter > 5 ? 'yellow' : 'deeppink'};
  text-align:center;
`;

  let Title = styled.h1`
  font-size:3em;
  color:white;
  border-bottom:2px solid pink;
  display:inline-block;
`

  // jsx code
  return (
    <Container>
      <Title>Hello World</Title>
      <h1>Hello World</h1>
      <h1>Hello World</h1>
    </Container>
  )
}