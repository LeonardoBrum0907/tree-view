export function sum(a: number, b: number) {
   return a + b;
}

function App() {
   const result = sum(1, 1);
   return (
      <>
         <h1>{result}</h1>
      </>
   )
}

export default App
