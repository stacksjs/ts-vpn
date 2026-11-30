#!/usr/bin/env bun
/* eslint-disable no-console */
import process from 'node:process'
import { generateKeyPair } from '../src'

const command = process.argv[2] || 'help'

if (command === 'keygen') {
  const pair = generateKeyPair()
  console.log(JSON.stringify(pair, null, 2))
}
else {
  console.log([
    'ts-vpn — native WireGuard v1 VPN core, full-tunnel routing, kill switch, and desktop control plane',
    '',
    'Commands:',
    '  ts-vpn keygen   Generate a Curve25519 keypair',
  ].join('\n'))
}
