---
title: How UnifOMR works
lead: The server finds your payments without learning which ones they are. The finding is fast. The fetching is still heavy, so this is an experiment.
description: UnifOMR in darkfi-lightwalletd. How a server can find a wallet's payments without learning which ones they are, what we measured, the settings we use, and where it stops.
button: Read the paper
button_link: https://eprint.iacr.org/2026/910
button2: See our code
button2_link: https://github.com/nighthawk-apps/blackhawk/tree/main/crates/blackhawk-unifomr
picture: omr
---

Normally, your wallet downloads every payment in the new blocks and tries its key on each one. The server doesn't learn which ones are yours, but the work grows with the network, and nearly all of it is for other people's payments.

UnifOMR turns this around. The server does the looking, on data it can't read. Researchers from Yale and Boston University published the method in May 2026. Ours is written in Rust, and every Nighthawk wallet has it built in, switched off.

## Four steps

<ol class="four">
<li><i class="pic clue" aria-hidden="true"></i><h3>The sender adds a clue</h3><p>It's a small marker of 2.6 KB, made for the person who gets paid. To everyone else it looks like noise.</p></li>
<li><i class="pic look" aria-hidden="true"></i><h3>The server checks them blind</h3><p>Your wallet gives it a detection key. That key can test every clue, but each answer comes out locked.</p></li>
<li><i class="pic open" aria-hidden="true"></i><h3>Your wallet opens the list</h3><p>4,096 locked answers fit in 40 KB. Only your wallet can open them and see which ones say yes.</p></li>
<li><i class="pic fetch" aria-hidden="true"></i><h3>It fetches without pointing</h3><p>The request is locked too. Request and reply always have the same size, whether you got ten payments or none.</p></li>
</ol>

## What we measured

This is one round of 4,096 payments, on a Mac with an M5 chip.

<div class="figs">
<figure class="card">
<figcaption>What the wallet downloads</figcaption>
<dl class="bars">
<div><dt>Normal sync</dt><dd><svg class="plain" aria-hidden="true"><rect width="10%" height="100%" rx="4"/></svg><span>1.9 MB</span></dd></div>
<div><dt>UnifOMR, finding</dt><dd><svg aria-hidden="true"><rect width="3" height="100%" rx="1"/></svg><span>0.06 MB</span></dd></div>
<div><dt>UnifOMR, fetching</dt><dd><svg aria-hidden="true"><rect width="100%" height="100%" rx="4"/></svg><span>18.6 MB</span></dd></div>
</dl>
</figure>
<figure class="card">
<figcaption>How long the wallet works, on one core</figcaption>
<dl class="bars">
<div><dt>Normal sync</dt><dd><svg class="plain" aria-hidden="true"><rect width="52.7%" height="100%" rx="4"/></svg><span>54 ms</span></dd></div>
<div><dt>UnifOMR, finding</dt><dd><svg aria-hidden="true"><rect width="3" height="100%" rx="1"/></svg><span>0.3 ms</span></dd></div>
<div><dt>UnifOMR, fetching</dt><dd><svg aria-hidden="true"><rect width="100%" height="100%" rx="4"/></svg><span>103 ms</span></dd></div>
</dl>
</figure>
</div>

**Finding is the good part.** The list is more than 30 times smaller than the payments, and the wallet opens it in a blink.

**Fetching is the problem.** The reply is the whole round in locked form, so it's about ten times what normal sync downloads. That's why normal sync is the better choice today, and why the wallets use it.

The paper fetches in another way. There, up to 50 messages out of 524,288 come back in about 0.8 MB. That's the piece ours is missing.

### What it asks of the server

<div class="scroll" tabindex="0" role="region" aria-label="Server times">
<table>
<thead><tr><th scope="col">One round of 4,096 payments</th><th scope="col">Mac, M5</th><th scope="col">Linux PC</th></tr></thead>
<tbody>
<tr><th scope="row">Get the clues ready, once for all wallets</th><td>12 ms</td><td>118 ms</td></tr>
<tr><th scope="row">Make the list for one wallet</th><td>6 ms</td><td>42 ms</td></tr>
<tr><th scope="row">Answer one wallet's fetch</th><td>24 ms</td><td>about 178 ms</td></tr>
<tr><th scope="row">Clues checked in a second, for one wallet</th><td>about 700,000</td><td>about 98,000</td></tr>
<tr><th scope="row">Whole rounds in a second</th><td>about 33</td><td>about 4.5</td></tr>
</tbody>
</table>
</div>

The last two rows are worked out from the times above, with the whole machine busy and without the network in between. A round covers at least 1,024 blocks, which is about 34 hours on the test network.

### What the paper reports

The researchers tried it with 524,288 messages of 612 bytes on a cloud server. The numbers for UnifOMR are for the settings we use.

<figure class="card one">
<figcaption>Server time for one wallet</figcaption>
<dl class="bars">
<div><dt>SophOMR, the best before it</dt><dd><svg class="plain" aria-hidden="true"><rect width="100%" height="100%" rx="4"/></svg><span>1,258 s</span></dd></div>
<div><dt>UnifOMR</dt><dd><svg aria-hidden="true"><rect width="3.3%" height="100%" rx="3"/></svg><span>41 s</span></dd></div>
</dl>
</figure>

The wallet downloads 6 MB for that, where all the messages together would be 321 MB. SophOMR needs only 0.3 MB, but the server works 30 times longer. These are the paper's results, not ours.

## What it's good for, and where it stops

<div class="knows">
<div>
<h3>What you gain</h3>
<ul class="ticks">
<li>The server doesn't learn which payments are yours, or whether there were any. Normal sync hides that too.</li>
<li>Finding them costs the wallet 14 bytes and a fraction of a microsecond for each payment.</li>
<li>Nobody can slip in a false clue key. The person who gets paid signs it, and the sender checks.</li>
<li>If you turn it on and something is missing, you can turn it off and scan again.</li>
</ul>
</div>
<div>
<h3>Where it stops</h3>
<ul class="dots">
<li>It misses every payment without a clue: from DarkFi's own <code>drk</code> wallet, through another server, or from mining.</li>
<li>It downloads more than normal sync, for now.</li>
<li>Clues aren't on the chain. Only the server that passed on the payment has them.</li>
<li>The server still sees which stretch of blocks you ask for, and your IP address without Nym or Tor.</li>
</ul>
</div>
</div>

## The settings we use

<dl class="facts">
<div><dt>Method</dt><dd>UnifOMR, parameter set 2 of the paper. On the wire it's called <code>unifomr-v2</code></dd></div>
<div><dt>Security</dt><dd>More than 128 bits, by the paper's estimate</dd></div>
<div><dt>Clue</dt><dd>2,573 bytes. Ring LWE with n = 1,024, q = 1,032,193 and 2 bits to check</dd></div>
<div><dt>Clue key</dt><dd>2,596 bytes. The server hands them out in groups, so it doesn't learn whom you pay</dd></div>
<div><dt>Locked sums</dt><dd>BFV with degree 4,096 and one 60-bit modulus</dd></div>
<div><dt>False alarm</dt><dd>About 1 in 12 million. The wallet notices and drops it</dd></div>
<div><dt>Missed clue</dt><dd>1 in 2<sup>128</sup> by the paper, so practically never</dd></div>
<div><dt>Detection key</dt><dd>31.5 MB to send. The server keeps it in memory only, for up to 24 hours, where it takes 67 MB</dd></div>
<div><dt>One round</dt><dd>1,024 to 8,192 blocks, and at most 32,768 payments</dd></div>
<div><dt>One fetch</dt><dd>31 KB to ask and 18.6 MB back, for every 4,096 payments</dd></div>
</dl>

## Try it

Our [test server](/connect) has it switched on. In the Nighthawk app, it's under **Settings**, **Advanced**.

To have it on [your own server](/run), build it with one more option:

```bash
./scripts/build.sh --features unifomr
```

<dl class="facts">
<div><dt>Up to 100 wallets</dt><dd>8 cores or more, 32 GB of memory, 200 GB of fast storage, 1 Gbit/s</dd></div>
<div><dt>Up to 1,000 wallets</dt><dd>15 to 30 such machines if all of them ask often, with 64 GB of memory each</dd></div>
<div><dt>Room for keys</dt><dd>8 GiB hold the keys of 128 wallets. When it's full, the one unused for longest goes, and that wallet sends its key again</dd></div>
</dl>

The machine sizes are estimates, not measurements.

- [Every limit and guarantee](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/unifomr_mvp_limits.md)
- [The format, byte by byte](https://github.com/nighthawk-apps/blackhawk/blob/main/crates/blackhawk-unifomr/WIRE.md)
- [Sizing a server](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/readme-extended.md#infrastructure-sizing)
- [What the server defends against](https://github.com/nighthawk-apps/darkfi-lightwalletd/blob/main/docs/security-threat-model.md)

<p class="fine">Mac: 26 December 2026, Apple M5 with 10 cores, blackhawk 0.4.11, middle value of 9 to 101 runs. Linux PC: x86-64, 28 November 2026. Its fetch is worked out from a part of one. Normal sync counts 456 bytes for each payment, the average on the test network.</p>
