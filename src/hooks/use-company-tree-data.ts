import { useEffect, useState } from "react";
import type { Component } from "../types/component.type";
import type { Asset } from "../types/asset.type";
import { getCompanyAssets, getCompanyLocations } from "../api/companies";
import type { Location } from "../types/location.type";

export function useCompanyTreeData(companyId: string | null) {
   const [locations, setLocations] = useState<Location[]>([])
   const [assets, setAssets] = useState<(Asset | Component)[]>([])
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState<Error | null>(null)

   useEffect(() => {
      if (!companyId) return

      let ignore = false
      setLoading(true)
      setError(null)

      Promise.all([getCompanyLocations(companyId), getCompanyAssets(companyId)])
         .then(([locationsData, assetsData]) => {
            if (ignore) return
            setLocations(locationsData)
            setAssets(assetsData)
         })
         .catch((err) => { if (!ignore) setError(err) })
         .finally(() => { if (!ignore) setLoading(false) })

         return () => { ignore = true }
   }, [companyId])

   return { locations, assets, loading, error }
}