import { useCompanies } from "./hooks/use-companies"

function App() {
   const { data, loading, error } = useCompanies()

   if (loading) return <p>Carregando...</p>
   if (error) return <p>{error.message}</p>

   return (
      <ul>
         {
            data.map((company) => (
               <li key={company.id}>{company.name}</li>
            ))
         }
      </ul>
   )
}

export default App
