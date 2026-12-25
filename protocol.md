---
title: The protocol
lead: One gRPC service, one protocol file. There's no account and no key to ask for.
description: How to talk to darkfi-lightwalletd over gRPC. The calls, a first request, and the libraries that already speak it.
button: Protocol file
button_link: https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/proto/lightwallet.proto
button2: Full documentation
button2_link: https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/readme-extended.md
picture: wire
---
{% assign net = site.data.networks | first %}
## Say hello

With [grpcurl](https://github.com/fullstorydev/grpcurl), from the folder of the source code:

```bash
grpcurl -import-path proto -proto lightwallet.proto \
  {{ net.host }}:{{ net.port }} \
  darkfi.lightwallet.DarkFiLightWallet/GetLightInfo
```

The answer has the name of the chain, the block height and the protocol version. Look at the version first. If its first number isn't the one you built for, stop there. Today it's {{ site.data.release.proto }}.

## What you can ask

<dl class="calls">
<div><dt>Where are we?</dt><dd><code>GetLightInfo</code> <code>GetChainTip</code> <code>SubscribeBlocks</code></dd></div>
<div><dt>Blocks, trimmed</dt><dd><code>GetBlock</code> <code>GetBlockRange</code> <code>GetCompactBlocksAtHeights</code> <code>GetCompactOutputBodies</code></dd></div>
<div><dt>What a wallet keeps up with</dt><dd><code>GetNullifiers</code> <code>GetNoteCommitments</code> <code>GetTreeState</code> <code>GetCheckpointSnapshot</code></dd></div>
<div><dt>Payments</dt><dd><code>SendTransaction</code> <code>GetTransaction</code></dd></div>
<div><dt>Tokens, DAOs and contracts</dt><dd><code>GetCompactOutputsByFunc</code> <code>GetCompactDaoCalls</code> <code>LookupZkas</code></dd></div>
</dl>

Wallets sync with `GetCompactOutputBodies`. It takes only padded ranges of blocks, because an exact range would show where a wallet left off.

If the server answers `RESOURCE_EXHAUSTED` or `UNAVAILABLE`, wait a moment and try again.

## Don't start from zero

- [Blackhawk](https://github.com/nighthawk-apps/blackhawk) is the wallet core of the Nighthawk apps, in Rust. It syncs, checks and pays through this server.
- [Moonshine](https://github.com/nighthawk-apps/moonshine) is a whole wallet for the terminal, and easy to script.
- [An AI agent can use it too](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/mcp-agents.md), through a small program on your own computer. It can only read unless you allow it to pay, and you set the limit.

## UnifOMR

This is an experiment. The server finds your payments for you, without learning which ones they are. It's off in the wallets by default, and it [misses some payments](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/unifomr_mvp_limits.md).
