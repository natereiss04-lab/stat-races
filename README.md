# Stat Races

The live board behind [sketchandscore.com/stat-races](https://sketchandscore.com/stat-races/): the NBA's points, rebounds, assists and steals races, drawn the way the Sketch & Score episode draws them.

- `update.py` rebuilds `data/latest.json` from ESPN's public box scores (final regular-season games only; a player must appear in 70% of his team's games to rank, the NBA's rule for its leaders). `cache/` holds one small file per game night.
- `sr_live.js` and `sr_live.css` draw the board. The site loads them from a pinned tag.
- `sr_bundle.js` is the earlier weekly board (tags v1.x).

Data: ESPN box scores. Player photos load from ESPN.
