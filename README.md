# lightwalletd.com

The site of [darkfi-lightwalletd](https://github.com/nighthawk-apps/darkfi-lightwalletd). GitHub Pages builds it with Jekyll from the branch `gh-pages`, so a push to that branch is live within minutes.

## Change something

| What | Where |
|---|---|
| Address and port of the servers | `_data/networks.yml`. Mainnet shows as "Coming soon" until it has a host and a port there |
| Drawings and steps for the day mainnet opens | `_mainnet/`. Jekyll skips that folder |
| Version and download | `_data/release.yml` |
| Pages | `index.html`, `connect.md`, `run.md`, `protocol.md`, `tech.md`, `links.md`, `disclosure.md`, `archive.html` |
| News | A new file in `_posts/`. Its address becomes `/posts/` and the name after the date |
| Numbers about UnifOMR | `tech.md`. The bars are drawn from the `width` of each `rect`, so change it along with the number beside it |
| Colors and layout | `assets/site.css`, one drawing for each theme in `assets/art/`: `-chalk` for dark, `-pencil` for light |

Look at it before you push: `bundle install` once, then `bundle exec jekyll serve`. GitHub builds with its own versions, so there is no lock file here.

## Leave as it is

- `_wc/` and the posts from 2021 to 2024. The signatures fit only the exact files, and old posts link to them by path and branch.
- `permalink` in `_config.yml`. Every address of a post depends on it.
