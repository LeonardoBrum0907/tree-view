import { useCompanies } from "./hooks/use-companies"

function App() {
   const { data, loading, error } = useCompanies()

   return (
      <>
         {
            loading ?
               (
                  <h1>Carregando...</h1>
               ) :
               data.map(item => (<p key={item.id}>{item.name}</p>))
         }
         {
            error && (<p>{error?.message}</p>)
         }
      </>
   )
}

export default App
