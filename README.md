# KappaSigmaMu App

This is a dedicated interface for Kusama Society.

## Dependencies

* [Node v24.18.0](https://nodejs.org/en/download)
* [yarn](https://yarnpkg.com)

## Setup

- Clone this repository.

- Copy the development sample config file on the root folder:
```bash
cp .env.development.sample .env.development
```

> Use `REACT_APP_PROVIDER_SOCKET=wss://kusama-asset-hub-rpc.polkadot.io` (or one of the other options available on the sample config file) if you want to connect to production RPC

## Installation

```bash
yarn install
```

After a Kusama Asset Hub or People runtime upgrade, refresh the chain metadata and descriptors:
```bash
yarn papi update
```

## Running a development node of Kusama

### Using Chopsticks:

- Copy the development sample config file on the config folder:
```bash
cp config/kusama.yml.sample config/kusama.yml
```

- Use [Chopsticks](https://github.com/AcalaNetwork/chopsticks) and set `REACT_APP_PROVIDER_SOCKET=ws://127.0.0.1:8000` on your `.env.development` to run a local fork of Kusama with predetermined Society storage and a custom runtime (uncomment the `wasm-override` parameter on the config file if you want a custom runtime):
```
yarn chopsticks
```

- Or start Chopsticks and the app together with one command. It waits for the Chopsticks RPC before starting the app, and Ctrl+C stops both:
```
yarn dev
```

- Private keys for development accounts. Change hard derivation key to switch from `Alice` to `Bob`, `Charlie`, etc. Use this private key to import these development accounts to a wallet of your choice.
```
bottom drive obey lake curtain smoke basket hold race lonely fit walk//Alice
```

### Building and running your own custom runtime

Chopsticks allows for custom runtimes to be used. You can build a custom runtime using our fork of the runtimes repository, this version changes the rotation periods from days to a few relay-chain blocks, in order to facilitate tests and development.
- Follow [this guide](https://docs.substrate.io/install/) to install Rust and the necessary dependencies to build Substrate
- Clone the [forked repository](https://github.com/KappaSigmaMu/custom-kusama-runtime) and checkout to this branch:
```
git checkout main
```
- Change the code (if you need, if not you can skip this step and use our customized version)
- In the root folder of the forked repository, browse to Asset Hub Kusama's runtime directory
```
cd system-parachains/asset-hubs/asset-hub-kusama
```
- Inside the directory, run:
```
cargo build --release
```
- After finishing the build, browse back to the root directory and copy the wasm blob to this repository, renaming it to `custom-kusama-runtime.wasm`:
```
cp target/release/wbuild/asset-hub-kusama-runtime/asset_hub_kusama_runtime.wasm ../kappasigmamu.github.io/custom-kusama-runtime.wasm
```
- Uncomment the `wasm-override` parameter on `config/kusama.yml` and run Chopsticks:
```
yarn chopsticks
```

- You can also access [Polkadotjs pointing to your development node](https://polkadot.js.org/apps/?rpc=ws%3A%2F%2F127.0.0.1%3A8000#/society) to interact with it.

### Managing Proof-of-Ink images

Curators publish approved photos to IPFS using the Python scripts in `scripts/poi`.
The website reads the public folder CID from `public/poi.json`; it never needs Pinata credentials.
Direct website uploads are not available.

Release prerequisites:
- After deploying the credential-free site, revoke the leaked Pinata key pair and rotate any credentials that used it.
- Keep replacement credentials curator-only in `scripts/poi/.env`, never in browser build variables.
- Before the external `upload-bot` uploads again, remove the old-folder unpinning in its `poi/job.py` (lines 78–80).
  The bot uses a different key pair; updating this repository does not update that pipeline.

#### Requirements:
- Python libraries:
```
pip3 install requests Pillow pillow-heif python-dotenv
```

#### Optimizing images
- Optimize an entire folder:
```
python3 optimize_multiple.py <folder_path>
```
- Rename and optimize single image:
```
python3 rename_and_optimize.py <image_path> <member_hash>
```

#### Interacting with IPFS/Pinata
- Copy `scripts/poi/.env.example` to `scripts/poi/.env` and set curator-only `PINATA_API_KEY` and `PINATA_API_SECRET`.
- Never put credentials in `REACT_APP_*` variables. Those variables are public build inputs.
- Install IPFS and run it:
```
ipfs daemon
```
- Upload a complete folder containing only optimized `<member_address>.jpg` images:
```
python3 scripts/poi/upload.py <folder_path>
```
- Download pinned folder:
```
python3 scripts/poi/download.py <ipfs_hash> <download_path>
```
- Add one approved photo to the folder currently recorded in `public/poi.json`:
```
python3 scripts/poi/job.py <image_path> <member_address> [force]
```

The job downloads the existing folder into a temporary directory and leaves the source photo unchanged.
It stops if any download or upload fails. `force` explicitly replaces an existing member photo.
After pinning succeeds, the uploader atomically updates `public/poi.json`. It never unpins the previous folder.
Review and commit that manifest, then publish it through the site's normal release process.
Run one curator update at a time. Git history records earlier CIDs for rollback.

Run the uploader's isolated tests without contacting Pinata or IPFS:
```
python3 -m unittest discover scripts/poi
```

#### Bulletin Chain copy
The gallery first loads each photo from a copy on the [Polkadot Bulletin Chain](https://github.com/paritytech/polkadot-bulletin-chain) testnet (Paseo), listed in `public/poi-bulletin.json`.
The Pinata folder remains a fallback for photos already published there. Newly recovered photos are currently on Paseo only; they have no Pinata fallback yet.
The gallery groups current members, suspended members, and former members whose photos are listed in the Bulletin manifest. The founder is excluded.

- The copy lasts only while its uploader account holds a storage allowance. The `Keep PoI on Bulletin` workflow extends that allowance daily and fails when a photo is missing from the chain or the gateway.
- Uploads sign with the uploader account: set `BULLETIN_SURI="<mnemonic>[//derivation]"` in `scripts/poi/.env`. The other commands need no secret.
- After publishing a photo to Pinata, copy it to the Bulletin Chain, then review and commit the manifest:
```
node scripts/poi/bulletin.mjs upload <folder_path|image_path>
```
- Extend the allowance by hand, for a first upload or after a failed workflow:
```
node scripts/poi/bulletin.mjs authorize
```
- Check the allowance and that every photo is on chain with auto-renewal:
```
node scripts/poi/bulletin.mjs status
```
- Download every photo from the gateway and check its hash:
```
node scripts/poi/bulletin.mjs verify
```

Photos that expired, or a testnet that was reset, come back with `authorize` followed by `upload` on the full folder: the CIDs stay the same.
A replaced testnet has new endpoints: update `NETWORKS` in `scripts/poi/bulletin.mjs` and upload again.
`--network polkadot` targets mainnet, where only Polkadot governance or a People Chain personhood claim grants the allowance and no public gateway serves the photos.

#### Anatomy map
The David view of the Home page canary marks each Proof-of-Ink tattoo on a 3D model of Michelangelo's David, read from `public/poi-anatomy.json`. Picking a mark opens a card with the member and the placement confidence.

- `placements`: one entry per photo. `region` and `side` say where the mark is drawn. `sideConfirmed` marks a side the member told us, which overrides the readings. `p` is the mean probability of that body area over five independent AI readings of the photo, `lo` and `hi` its 95% confidence interval, and `alts` the other plausible areas.
- `regions`: the body areas and the patch of the statue each one covers.
- The statue, `public/static/david.glb`, is a decimated copy of [David by Scan the World](https://commons.wikimedia.org/wiki/File:David_(Michelangelo).stl), licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The `?` button on the David view credits it, next to the placement confidence scale. Its Draco decoder in `public/static/draco/` is copied from `three/examples/jsm/libs/draco/gltf/`.
- The fig leaf, `public/static/fig-leaf.glb`, is our own model, shaped to the statue. No mark is placed on the skin it covers.

## Application:

```
yarn start
```

## Linter

```
yarn lint
```

You can automatically fix some issues with `yarn lint:fix`


## Tests

### Unit tests (Jest)

```bash
yarn test
```

Watch mode:

```bash
yarn test --watch
```

Non-watch run (as used in CI):

```bash
CI=true yarn test --watchAll=false
```

### End-to-end tests (Cypress)

E2E tests run against a local Chopsticks fork and the test dev server. Copy the Chopsticks config first:

```bash
cp config/kusama.yml.sample config/kusama.yml
```

Run a suite:

```bash
yarn test:e2e dashboard
yarn test:e2e smoke
yarn test:e2e wallet
yarn test:e2e bidding
yarn test:e2e payouts
yarn test:e2e candidate-voting
yarn test:e2e members
yarn test:e2e membership-claim
yarn test:e2e index-selector
yarn test:e2e user-journeys
yarn test:e2e error-handling
yarn test:e2e suspended
```

Run every suite:

```bash
yarn test:e2e all
```

Run tests matching a title substring:

```bash
yarn test:e2e grep "should place a bid"
```

Re-run only tests that failed in the previous run (any command above accepts this flag):

```bash
yarn test:e2e bidding --failed
yarn test:e2e all --failed
yarn test:e2e grep "place a bid" --failed
```

Failed tests are cached in `cypress/.cache/failed-tests.json` after each run.

Interactive / local debugging:

```bash
yarn test:e2e open             # Cypress UI with Chopsticks + dev server
yarn test:e2e smoke --headed   # run a suite with a visible browser
```

All suite commands are implemented by `scripts/test-e2e.js`, which starts Chopsticks, waits for RPC readiness, starts the app, and runs Cypress.

## Production bundle

```
yarn build
```

Builds the app for production to the `build` folder.

## Documentation

- [Polkadot Developer Docs](https://docs.polkadot.com)
- [Create React App](https://github.com/facebook/create-react-app)
- [Polkadot API (PAPI)](https://papi.how)
- [Chopsticks](https://github.com/AcalaNetwork/chopsticks)
