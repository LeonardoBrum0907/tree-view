### Desafio
Construir uma aplicação de visualização em árvore que mostre os ativos das empresas. Essa árvore é composta por componentes, ativos e localizações.

*Componentes*
- São as partes que constituem um ativo;
- Componentes são tipicamente associados a um ativo, mas o cliente pode querer adicionar componentes sem um ativo ou uma localização como pai (direto na raiz);
- Componentes normalmente incluem sensores de vibração ou de energia e têm status `operating` ou `alert`.

*Ativos/Sub-ativos*
- Ativos são um conjunto de componentes;
- Alguns ativos são muito grandes, como uma esteira transportadora, e podem conter N sub-ativos;
- Você pode saber que um item é um ativo se ele tiver outro ativo ou um componente como filho.

*Localização/Sub-localização*
- Uma localização representa o local onde os ativos estão. Os clientes podem querer dividir localizações grandes para manter suas hierarquias mais organizadas. Portanto, localizações podem conter N sub-localizações.

---

### Funcionalidades

*Página de ativos*
- A árvore de ativos é a funcionalidade principal, oferecendo uma representação visual em árvore da hierarquia de ativos da empresa.
- Subfuncionalidades:
   1. Visualização:
      - Apresentar uma estrutura de árvore dinâmica exibindo componentes, ativos e localizações.
   2. Filtros:
      - Busca de texto: os usuários podem buscar componentes, ativos ou localizações específicos dentro da hierarquia de ativos.
      - Sensores de energia: implementar um filtro para isolar os sensores de energia dentro da árvore.
      - Status crítico do sensor: integrar um filtro para identificar ativos com sensor em status crítico.
   3. Quando os filtros estiverem aplicados, o ativo pai *NÃO PODE SER ESCONDIDO*. O usuário deve conhecer o caminho completo do ativo. Os itens que não estão relacionados ao caminho do ativo devem ser escondidos.

---

### Dados Técnicos
Você tem ativos e localizações e precisa relacionar ambos para construir a árvore.

*Coleção de localizações*
Contém apenas localizações e sub-localizações (compostas por `name`, `id` e, opcionalmente, `parentId`).
```json
{
  "id": "65674204664c41001e91ecb4",
  "name": "PRODUCTION AREA - RAW MATERIAL",
  "parentId": null
}
```

Se uma localização possui um `parentId`, significa que é uma sub-localização.
```json
{
  "id": "656a07b3f2d4a1001e2144bf",
  "name": "CHARCOAL STORAGE SECTOR",
  "parentId": "65674204664c41001e91ecb4"
}
```

*Coleção de ativos*
Contém ativos, sub-ativos e componentes (compostos por `name`, `id` e, opcionalmente, `locationId`, `parentId` e `sensorType`).

Se o item tem um `sensorType`, significa que é um componente. Se não tem uma localização nem um `parentId`, significa que ele não está vinculado a nenhum ativo ou localização na árvore.
```json
//root/component
{
  "id": "656734821f4664001f296973",
  "name": "Fan - External",
  "parentId": null,
  "sensorId": "MTC052",
  "sensorType": "energy",
  "status": "operating",
  "gatewayId": "QHI640",
  "locationId": null
}
```

Se o item tem uma localização e não tem um `sensorId`, significa que ele é um ativo cujo pai é uma localização da coleção de localizações.
```json
//location/asset
{
  "id": "656a07bbf2d4a1001e2144c2",
  "name": "CONVEYOR BELT ASSEMBLY",
  "locationId": "656a07b3f2d4a1001e2144bf"
}
```

Se o item tem um `parentId` e não tem um `sensorId`, significa que ele é um ativo com outro ativo como pai.
```json
//asset/sub-asset
{
  "id": "656a07c3f2d4a1001e2144c5",
  "name": "MOTOR TC01 COAL UNLOADING AF02",
  "parentId": "656a07bbf2d4a1001e2144c2"
}
```

Se o item tem um `sensorType`, significa que é um componente. Se tem uma localização ou um `parentId`, significa que ele tem um ativo ou uma localização como pai.
```json
//asset/component
{
  "id": "656a07cdc50ec9001e84167b",
  "name": "MOTOR RT COAL AF01",
  "parentId": "656a07c3f2d4a1001e2144c5",
  "sensorId": "FIJ309",
  "sensorType": "vibration",
  "status": "operating",
  "gatewayId": "FRH546"
}
```

```
- ROOT
  |
  ├── PRODUCTION AREA - RAW MATERIAL [Location]
  |     |
  |     ├── CHARCOAL STORAGE SECTOR [Sub-Location]
  |     |     |
  |     |     ├── CONVEYOR BELT ASSEMBLY [Asset]
  |     |     |     |
  |     |     |     ├── MOTOR TC01 COAL UNLOADING AF02 [Sub-Asset]
  |     |     |     |     |
  |     |     |     |     ├── MOTOR RT COAL AF01 [Component - Vibration]
  |
  ├── Fan - External [Component - Vibration]
```