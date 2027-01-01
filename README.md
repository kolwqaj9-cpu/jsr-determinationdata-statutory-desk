# determinationdata-statutory-desk (Deno / JSR)

Statutory Desk client and MCP bridge entry points for zero-upload public-registry entity screening.

- Certificate gate: https://determinationdata.com/statutory-desk/?sku=DD-LINTER-149&gate=certificate&src=jsr_io
- Facts: 56,037-key offline index, 1 free decrypted hit, $149 card / $1,980 wire, Ed25519 offline certificate

```ts
import { gateUrl } from "jsr:@determinationdata/determinationdata-statutory-desk@0.1.0";
console.log(gateUrl("jsr_io"));
```

Thin wrapper only; no dataset is bundled. The gate above issues the certificate tier.
