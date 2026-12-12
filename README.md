# League champ collection

A small web app for browsing League of Legends champions. It loads the champion list from Riot's public Data Dragon API, shows each champion as a card with name, picture and short lore, and lets you search by name. Click a card to open a detail view with the champion's stat ratings.

**Live:** https://leahjkh.github.io/LolChamps/

## Tech

- HTML, CSS and vanilla JavaScript
- `fetch` with async/await against the Data Dragon API (`ddragon.leagueoflegends.com`)
- Champion pictures are stored in `img/champion/`

## Run it locally

There is nothing to install. Open `index.html` in a browser, or serve the folder with any static server, for example:

```bash
git clone https://github.com/LeahJKH/LolChamps.git
cd LolChamps
npx serve .
```

An internet connection is needed because the data comes from the API.

## Notes

This is a learning project about fetching and rendering API data. It is a fan project and is not affiliated with Riot Games. The data version in the code is fixed (patch 15.23.1), so new champions are not shown until the URL is updated.
