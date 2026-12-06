import { useEffect, useState } from "react";
import type { Company } from "../types/company.type";
import { getCompanies } from "../api/companies";

export function useCompanies() {
   const [data, setData] = useState<Company[]>([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState<Error | null>(null)

   useEffect(() => {
      let ignore = false

      getCompanies()
         .then((companies) => { if (!ignore) setData(companies) })
         .catch((err) => { if (!ignore) setError(err) })
         .finally(() => { if (!ignore) setLoading(false) })

      return () => { ignore = true }
   }, [])

   return { data, loading, error }
}