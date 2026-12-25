---
title: Run your own
lead: Your own server next to your own node. Then nobody else sees what your wallet asks for.
description: How to download or build darkfi-lightwalletd, connect it to a DarkFi node, and point a Nighthawk wallet at it.
button: See the download
button_link: "#get-it"
button2: Source code
button2_link: https://github.com/nighthawk-apps/darkfi-lightwalletd
picture: term
---
{% assign r = site.data.release %}{% assign base = site.server_repo | append: '/releases/download/v' | append: r.version %}
## What you need

- A Linux machine, or a Mac if you build it yourself.
- A DarkFi node on the same machine. DarkFi explains [how to run one](https://dark.fi/book/testnet/node.html).
- For up to 100 wallets: 4 processor cores, 8 GB of memory and a 100 GB SSD.

## Get it

<p class="acts"><a class="btn" href="{{ base }}/{{ r.file }}.tar.gz">Download for Linux <small>{{ r.size }}</small></a> <a class="btn quiet" href="{{ base }}/SHA256SUMS.txt">Checksum</a></p>

That's version {{ r.version }}, for Intel and AMD machines with Ubuntu 22.04, Debian 12 or newer. The same in a terminal, with a check that the file arrived whole:

```bash
curl -LO {{ base }}/{{ r.file }}.tar.gz
curl -LO {{ base }}/SHA256SUMS.txt
sha256sum -c SHA256SUMS.txt
tar xzf {{ r.file }}.tar.gz
cd {{ r.file }}
```
{% if r.source_version %}
The newest version, {{ r.source_version }}, is out as source code only.{% endif %} To build it, you need Rust 1.97 or newer and `protoc`:

```bash
git clone https://github.com/nighthawk-apps/blackhawk
git clone https://github.com/nighthawk-apps/darkfi-lightwalletd
cd darkfi-lightwalletd
./scripts/build.sh
```

The program is then in `target/release`.

## Tell it about your node

Copy the example. It's already set for the test network:

```bash
cp lightwalletd.toml.example lightwalletd.toml
```

These are the lines that matter:

```toml
network = "testnet"
chain_name = "darkfi-testnet"
darkfid_endpoint = "tcp://127.0.0.1:18345"   # your node
grpc_listen = "127.0.0.1:9067"               # where wallets connect
```

If the file is broken, or the network and the chain don't match, the server stops at the start. It ignores a setting it doesn't know, so watch the spelling.

## Start it

```bash
./darkfi-lightwalletd --config lightwalletd.toml
```

It reads the blocks from your node, trims them and keeps a small copy. Point a wallet on the same computer at it, in the app under **Settings**, **Network**:

```
http://127.0.0.1:9067
```

Or try it with [Moonshine](https://github.com/nighthawk-apps/moonshine):

```bash
moonshine --server http://127.0.0.1:9067 sync
```

## Let others in

As soon as other machines can reach it, the server insists on a certificate. Without one, it won't start. A script in the source code gets one from Let's Encrypt and prints the fingerprint that the wallets need next to your address:

```bash
./scripts/generate_tls_cert.sh letsencrypt --domain lw.example.com --email you@example.com
```

Read these before you open it to the world:

- [Hardening](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/deploy-hardening.md)
- [Certificates and pinning](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/TLS_PINNING.md)
- [What it defends against](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/security-threat-model.md)
- [When a wallet can't sync](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/connectivity-triage.md)

<p class="fine">Download checked on {{ r.checked }}.</p>
