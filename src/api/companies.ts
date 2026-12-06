import type { Asset } from "../types/asset.type"
import type { Company } from "../types/company.type"
import type { Component } from "../types/component.type"
import type { Location } from "../types/location.type"

const BASE_URL = 'https://fake-api.tractian.com'

export async function getCompanies(): Promise<Company[]> {
   const response = await fetch(`${BASE_URL}/companies`)

   if (!response.ok) {
      throw new Error(`Erro ao buscar empresas: ${response.status}`)
   }

   return response.json()
}

export async function getCompanyLocations(companyId: string): Promise<Location[]> {
   const response = await fetch(`${BASE_URL}/companies/${companyId}/locations`)

   if (!response.ok) {
      throw new Error(`Erro ao buscar locais: ${response.status}`)
   }

   return response.json()
}

export async function getCompanyAssets(companyId: string): Promise<(Asset | Component)[]> {
   const response = await fetch(`${BASE_URL}/companies/${companyId}/assets`)

   if (!response.ok) {
      throw new Error(`Erro ao buscar ativos: ${response.status}`)
   }

   return response.json()
}