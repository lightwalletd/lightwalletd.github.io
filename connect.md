---
title: Use the test server
lead: Every Nighthawk wallet already points to it. Create a wallet, and it starts to sync.
description: The address and port of the public DarkFi testnet server, how Nighthawk wallets use it, and what to do when a wallet won't sync.
button: Get Nighthawk
button_link: https://nighthawkwallet.com
picture: plug
---

{% include servers.html %}

## In your wallet

1. Get [Nighthawk](https://nighthawkwallet.com) for your phone or computer, or [Moonshine](https://github.com/nighthawk-apps/moonshine) for the terminal.
2. Create a wallet. There's nothing to set up for the server.
3. Did you change the server before? In the app, go to **Settings**, **Network**, and pick testnet.lightwalletd.com again.

The coins on the test network have no value. Never give your 22 words to anyone, and that includes us. No server needs them.

## The details

{% assign net = site.data.networks | first %}
<dl class="facts">
<div><dt>Host</dt><dd><code>{{ net.host }}</code></dd></div>
<div><dt>Port</dt><dd><code>{{ net.port }}</code></dd></div>
<div><dt>Speaks</dt><dd>gRPC over TLS, protocol {{ site.data.release.proto }}</dd></div>
<div><dt>Network</dt><dd>DarkFi testnet, <code>darkfi-testnet</code></dd></div>
</dl>

It isn't a website, so there's nothing to see when you open the address in a browser.

## Its certificate

The wallets accept only the certificate they know, so that nobody else can pose as the server. The certificate is replaced now and then, and new versions of the wallets bring the new one along. If a wallet suddenly refuses to connect, update the wallet first.

Other programs need the certificate's fingerprint. [Here is the current one, and how to read it yourself](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/mcp-agents.md#public-testnet-httpstestnetlightwalletdcom443).

## If it won't sync

<dl class="trouble">
<div><dt>The block height stands still</dt><dd>Perhaps nobody is mining right now. A test network can stall for a while, and the wallet goes on by itself when new blocks come.</dd></div>
<div><dt>The server doesn't answer</dt><dd>The wallet keeps trying, after 5 seconds at first and up to 5 minutes apart later. The server may be down while we work on it.</dd></div>
<div><dt>The wallet reports another version</dt><dd>Server and wallet have to speak the same protocol version. Get the newest wallet.</dd></div>
<div><dt>Too many requests</dt><dd>The wallet waits and tries again. You don't have to do anything.</dd></div>
</dl>

The test network can also be reset. Everything on it is gone then, and the wallet syncs again from the start.
