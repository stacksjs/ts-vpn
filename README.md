# ts-vpn

Encrypted private VPN engine, full-tunnel routing, packet-filter kill switch, peer coordinator, and macOS desktop control plane built with Bun, TypeScript, and a dependency-free Zig core (`native/`).

## Install

```sh
bun add ts-vpn
```

## Exports

- `ts-vpn` — Core protocol, key management, coordinator, peer session, full-tunnel capture & kill switch, and native Zig FFI bindings.
- `ts-vpn/desktop` — Desktop control plane (`connect`, `disconnect`, `readTunnels`, `readIdentity`, `readSettings`, `writeSettings`, `REGIONS`, `DNS_LABELS`, `pairingUrl`, `lookupLocation`, privileged helper & login item management).

## Usage

```ts
import { defaultRouteCommands, pfRules } from 'ts-vpn'
import { DNS_LABELS, REGIONS, readSettings } from 'ts-vpn/desktop'

console.log(REGIONS, DNS_LABELS, readSettings())
```

## Native Zig Core

```sh
bun run build:native
bun run test:native
```

## License

MIT
