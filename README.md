### Desafio
Construir uma aplicação de visualização em árvore, onde mostre os ativos das empresas. Essa árvore é composta por components, ativos e localização

*Components*
- são as partes que constituem um ativo;
- componentes são tipicamente associados a um ativo, mas o cliente pode querer adicionar componentes sem um ativo como pai ou localização como pai (direto na raiz);
- componentes normalmente incluem sensores de vibração ou energia, e status operating ou alert

*Ativos/Sub-ativos*
- ativos são um conjunto de componentes;
- alguns ativos são muito grandes, como uma esteira transportadora e eles podem conter N sub-ativos;
- você pode saber se um item é um ativo, se ele tem outro ativo ou componente como filho.

*Localização/Sub-localização*
- localização representa um local onde os ativos são localizados. Para grandes localizações, os clientes podem querer dividir eles para manter suas hierarquias mais organizadas. Portanto, localizações podem conter N sub-localizações.

---

### Funcionalidades

*Página de ativos*
- A árvore de ativos é a funcionalidade principal, oferecendo uma representação visual em árvore da hierarquia de ativos da empresa
- Sub-funcionalidades:
   1. Visualização:
      - Apresentar uma estrutura de árvore dinâmica exibindo componentes, ativos e localização
   2. Filtros:
      - Busca de texto: usuários podem buscar por componentes/ativos/localizações específicos dentro da hierarquia de ativos.
      - Sensores de energia: implemente um filtro para isolar os sensores de energia dentro da árvore.
      - Status critico do sensor: integre um filtro para identificar um ativo com status crítico do sensor (status crítico corresponde a `alert`).
   3. Quando os filtros estão aplicados, o ativo pai *NÃO PODE SER ESCONDIDO*. O usuário deve conhecer o caminho completo do ativo. Os itens que não são relacionados ao caminho do ativo, devem ser escondidos.

---

### Dados Técnicos
Você tem Ativos e localizações, você precisa relacionar ambos para construir a árvore.

*Coleção de localizações*
Contém apenas localizações e sub-localizações (composta por name, id e parentId opcionalmente)
```json
{
  "id": "65674204664c41001e91ecb4",
  "name": "PRODUCTION AREA - RAW MATERIAL",
  "parentId": null
}
```

Se uma localização possuí um parentId, significa que é uma sub-localização
```json
{
  "id": "656a07b3f2d4a1001e2144bf",
  "name": "CHARCOAL STORAGE SECTOR",
  "parentId": "65674204664c41001e91ecb4"
}
```

*Coleção de Ativos*
Contém ativos, sub-ativos e componentes (composto pr name, id e locationId opcionalmente, parentId e sensorType)

Se o item tem um sensorType, significa que é um componente. Se não tem uma localização ou um parentId, significa que ele não está vinculado a nenhum ativo ou local na árvore.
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

Se o item tem uma localização e não tem um sensorId, siginifica qu eele é um ativo com uma localização como pai, de coleção de localização.
```json
//location/asset
{
  "id": "656a07bbf2d4a1001e2144c2",
  "name": "CONVEYOR BELT ASSEMBLY",
  "locationId": "656a07b3f2d4a1001e2144bf"
}
```

Se o item tem um parentId e não tem um sensorId, significa que ele é um ativo com outro ativo como pai.
```json
//asset/sub-asset
{
  "id": "656a07c3f2d4a1001e2144c5",
  "name": "MOTOR TC01 COAL UNLOADING AF02",
  "parentId": "656a07bbf2d4a1001e2144c2"
}
```

Se o item tem um sensorType, significa que é um componente. Se tem uma localização ou um parentId, significa que ele tem um ativo ou localização como pai.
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