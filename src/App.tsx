import { useCompanies } from "./hooks/use-companies"

function App() {
   const { data, loading, error } = useCompanies()

   return (
      <>
         {loading ? (
            <h1>Carregando...</h1>
         ) :
            data.map(item => (<h1>{item.name}</h1>))
         }
      </>
   )
}

export default App
