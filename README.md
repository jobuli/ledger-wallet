# Ledger Wallet

A Ledger-style hardware wallet companion app (similar to Ledger Live mobile). Connect a **Ledger Nano X** via **Web Bluetooth**, derive Ethereum accounts, and view balances.

## Features

- **Connect Ledger Nano X** over Bluetooth (Web Bluetooth API)
- **Derive first 5 Ethereum accounts** (BIP44 path `44'/60'/0'/0/n`)
- **Portfolio view**: ETH balance and USD value (CoinGecko-style price)
- **Account switcher**: bottom sheet to switch between derived accounts
- **Disconnect**: clear session and return to connect screen

## Requirements

- **Ledger Nano X** (BLE). Nano S/S+ require USB and are not supported in this web app.
- **Browser**: Chrome, Edge, or Opera (Web Bluetooth support). HTTPS or localhost.
- **Device**: Unlock Ledger and open the **Ethereum** app before connecting.

## Setup

```bash
cd ledger
cp .env.local.example .env.local   # optional: add NEXT_PUBLIC_MAINNET_RPC_HTTP_URL
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001). Use **HTTPS** or **localhost** for Web Bluetooth.

## Tech stack

- Next.js 14, React 18, TypeScript
- **@ledgerhq/hw-transport-web-ble** + **@ledgerhq/hw-app-eth** for device connection and address derivation
- **wagmi** + **viem** for mainnet balance reads
- **TanStack Query** for ETH price and caching
- Tailwind CSS

## Project structure

- `src/app/` — Next.js App Router (layout, page)
- `src/components/` — UI: ConnectLedgerScreen, LedgerWalletScreen, AccountsSheet, etc.
- `src/context/LedgerContext.tsx` — connection state and derived accounts
- `src/lib/ledger.ts` — Web BLE transport and ETH address derivation
- `src/hooks/` — useEthPrice, useEthAddressBalance

## Notes

- The app does **not** keep a live BLE connection. It connects once to derive addresses, then closes the transport. Balances are read via RPC.
- Optional: set `NEXT_PUBLIC_MAINNET_RPC_HTTP_URL` in `.env.local` for a dedicated mainnet RPC.
