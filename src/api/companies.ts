import type { Company } from "../types/company.type"

const BASE_URL = 'https://fake-api.tractian.com'

export async function getCompanies(): Promise<Company[]> {
   const response = await fetch(`${BASE_URL}/companies`)

   if (!response.ok) {
      throw new Error(`Erro ao buscar empresas: ${response.status}`)
   }

   return response.json()
}