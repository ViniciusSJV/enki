# O fluxo

```mermaid
flowchart TD
  A[Mapear e classificar] --> B[Medir o passo]
  B --> D{Pessoa decide, uma por vez}
  D --> S[Escrever a spec]
  S --> VS{Spec validada?}
  VS -- não --> S
  VS -- sim --> P[Prever, com hash]
  P --> C[Mudar o código e testar]
  C --> G{Portão}
  G -- reprova ou erro grave --> X[Parar e relatar] --> D
  G -- aprova --> R[Revisor separado e relatório]
  R --> V{Validado?}
  V -- ajustes --> C
  V -- sim --> K[Commit]
  K --> M{Mais paradas?}
  M -- sim --> P
  M -- não --> F[3a: linha de base candidata]
  F --> W{Pode gravar?}
  W -- não --> C
  W -- sim --> H[3b: gravar, medir de novo, documentos]
  H --> VF{Validado?}
  VF -- ajustes --> H
  VF -- sim --> U[Commit e push a pedido]
  U --> CI{CI verde em todos?}
  CI -- não --> C
  CI -- sim --> Z[Passo fechado] --> B
```
