# KoloGoods Smart Contracts

Soroban smart contracts for KoloGoods written in Rust. Implements the core circle logic for managing members, contributions, bulk purchases, and goods distribution.

## Quick Start

```bash
cd kolo_circle
cargo build --release
cargo test
```

## Project Structure

```
kolo_circle/
├── src/
│   └── lib.rs         # Contract implementation
├── tests/             # Contract tests
├── Cargo.toml
└── Cargo.lock
```

## Available Commands

- `cargo build --release` - Build contract
- `cargo test` - Run tests
- `cargo doc --open` - View documentation
- `soroban contract deploy --network testnet` - Deploy to testnet

## Environment Setup

Requires:
- Rust toolchain (1.70+)
- Soroban CLI (optional, for deployment)

Install Soroban CLI:
```bash
cargo install soroban-cli
```

## Contract Functions

- `create_circle` - Initialize a new circle
- `join_circle` - Add member to circle
- `contribute` - Record member contribution
- `trigger_bulk_purchase` - Initiate bulk purchase
- `rotate_distribution` - Rotate distribution rights
- `claim_goods` - Claim allocated goods

## Testing

Add tests in `tests/` directory:

```bash
cargo test
```

## Deployment

Deploy to Stellar testnet:

```bash
soroban contract deploy \
  --network testnet \
  --source <your-account>
```

Store the returned contract ID in backend `.env` as `KOLO_CIRCLE_CONTRACT_ID`.

## Development

Modify contract logic in `src/lib.rs`. Follow Soroban best practices and add tests for new functions.
