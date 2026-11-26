# catalog-api (DO288 Q1)

App Node mínima com dependência `express` para treinar:

```bash
oc new-app nodejs:20-ubi9~https://github.com/oniram/engenharia-ia#do288-q1-catalog-api \
  --name=catalog-api \
  --build-env npm_config_registry=https://registry.npmjs.org/
```

No CRC da VM GCP usamos `registry.npmjs.org` no lugar do Nexus da sala
(que não existe aqui). O builder é o ImageStream interno `nodejs:20-ubi9`.
