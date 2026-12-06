### Desafio
Construir uma aplicação de visualização em árvore, onde mostre os ativos das empresas. Essa árvore é composta por components, ativos e localização

*Components*
- são as partes que constituem um ativo;
- componentes são tipicamente associados a um ativo, mas o cleinte pode querer adicionar componentes sem um ativo como pai ou localização como pai (direto na raiz);
- componentes normalmente incluem sensores de energia e vibração, eles tem status de alerta e operação.

*Ativos/Sub-ativos*
- ativos são um conjunto de componentes;
- alguns ativos são muito grandes, como uma esteira transportadora e eles podem conter N sub-ativos;
- você pode saber se um item é um ativo, se ele tem outro ativo ou componente como filho.

*Localização/Sub-localização*
- localização representa um local onde os ativos são localizados. Para grandes localizações, os clientes podem querer dividir eles para manter suas hierarquias mais organizadas. Portanto, localizações podem conter N sub-localizações.

### Funcionalidades

*Página de ativos*
- A árvore de ativos é a funcionalidade principal, oferecendo uma representação visual em árvore da hierarquia de ativos da empresa
- Sub-funcionalidades:
   1. Visualização:
      - Apresentar uma estrutura de árvore dinamica exibindo componentes, ativos e localização
   2. Filtros:
      - Busca de texto: usuários podem buscar por componentes/ativos/localizações específicos dentro da hierarquia de ativos.
      - Sensores de energia: implemente um filtro para isolar os sensores de energia dentro da árvore.
      - Status critico do sensor: integre um filtro para identificar um ativo com statis critico do sensor.
   3. Quando os filtros estão aplicados, o ativo pai *NÃO PODE SER ESCONDIDO*. O usuário deve conhecer o caminho completo do ativo. Os itens que não são relacionados ao caminho do ativo, devem ser escondidos.