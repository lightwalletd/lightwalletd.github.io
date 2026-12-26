# For the day mainnet opens

The drawings of the site with mainnet switched on. Jekyll skips this folder, so nothing in it is on the site until you copy it.

| File in `art/` | What is new |
|---|---|
| `racks-*` | The big rack has the sign MAINNET. The one behind it is lit and has the sign TESTNET, without the tag "soon" |
| `hall-*` | The sign over the row of servers says MAINNET |
| `share.png` | The preview card for links: the new racks, and lightwalletd.com as the address |

Names and sizes are the same as in `assets/art/`, and the lights blink in the same places. So the styles stay as they are.

## Switch it on

1. Copy the drawings: `cp _mainnet/art/* assets/art/`
2. In `_data/networks.yml`, fill in host and port of mainnet, and move it above testnet. `connect.md` and `protocol.md` show the first network in that list.
3. Change the text that is only true for testnet:
   - `index.html`: the small print under the buttons ("This is a trial on a test network…"), and the description of the drawing. It can say: "Drawing: a rack of servers under a lit sign that says mainnet, wired to a phone and a laptop. Behind it stands a smaller rack with the sign testnet."
   - `connect.md`: the description at the top, the address in step 3, the line about coins without value, the row "Network", the link to the fingerprint, and the two notes about a test network that stalls or is reset.
   - `run.md`: the example settings with `network` and `chain_name`.
   - `links.md`: the links to the test network.
   - `_config.yml`: the description of the site ("Use the public testnet server…").
4. Look at it in both themes, on a wide window and on a phone, before you push.

If testnet closes when mainnet opens, the smaller rack is wrong and needs a new drawing.
