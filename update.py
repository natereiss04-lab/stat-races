#!/usr/bin/env python3
"""Daily build of the Stat Races data (points, rebounds, assists, steals per game).

Source: ESPN's public scoreboard and box-score feeds. Rules (same as the episode's data):
- Only final regular-season games (NBA Cup group, quarterfinal and semifinal games count; the Cup Championship does not,
  and is listed in "excluded" so the board can say why a game night left the races unchanged).
- A game is credited when the box score lists the player as having played.
- League leaders must have played 70% of their current team's games, rounded up (NBA.com statistical minimums).
- Ranked by the unrounded per-game average, highest first.

  python3 update.py            # refresh the last 3 days, rebuild data/latest.json
  python3 update.py --refresh-days 10
Stdlib only. Per-day results are cached in cache/ so a run only downloads recent nights.
"""
import argparse, datetime as dt, json, os, sys, time, urllib.request
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE, OUT = os.path.join(HERE, "cache"), os.path.join(HERE, "data")
SB = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates={d}"
BOX = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event={g}"
START = dt.date(2026, 10, 1)
STATS = {"pts": "points", "reb": "rebounds", "ast": "assists", "stl": "steals"}
NOT_PLAYED = {"STATUS_POSTPONED", "STATUS_CANCELED"}
TEAM = {"GS": "GSW", "NO": "NOP", "NY": "NYK", "SA": "SAS", "UTAH": "UTA", "WSH": "WAS"}
NAMES = {"Luka Doncic": "Luka Dončić", "Nikola Jokic": "Nikola Jokić", "Alperen Sengun": "Alperen Şengün",
         "Moussa Diabate": "Moussa Diabaté", "Jusuf Nurkic": "Jusuf Nurkić", "Jonas Valanciunas": "Jonas Valančiūnas",
         "Kristaps Porzingis": "Kristaps Porziņģis", "Nikola Vucevic": "Nikola Vučević",
         "Bogdan Bogdanovic": "Bogdan Bogdanović", "Dario Saric": "Dario Šarić", "Nikola Jovic": "Nikola Jović"}
SUFFIX = {"Jr.", "Sr.", "II", "III", "IV", "V"}
TOP = 25


def get(url, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (stat-races daily build)"})
            return json.loads(urllib.request.urlopen(req, timeout=40).read())
        except Exception as e:  # network or JSON
            if i == tries - 1:
                raise RuntimeError("could not load %s: %s" % (url, e))
            time.sleep(2 + 3 * i)


def today_et():
    return (dt.datetime.now(dt.timezone.utc) - dt.timedelta(hours=5)).date()


def surname(name):
    p = name.split()
    while len(p) > 1 and p[-1] in SUFFIX:
        p.pop()
    return (" ".join(p[1:]) if len(p) > 1 else p[0]).upper()


def load_day(day, refresh):
    """Return {"final": bool, "rows": [[pid, name, team, pos, pts, reb, ast, stl]], "teams": [codes that played]} for one ET date."""
    path = os.path.join(CACHE, day.isoformat() + ".json")
    if os.path.exists(path) and not refresh:
        d = json.load(open(path, encoding="utf-8"))
        if d.get("final"):
            return d
    sb = get(SB.format(d=day.strftime("%Y%m%d")))
    rows, teams, final, skipped = [], [], True, []
    for e in sb.get("events", []):
        c = e["competitions"][0]
        if (e.get("season") or {}).get("type") != 2:
            continue
        notes = " ".join(n.get("headline") or "" for n in c.get("notes", []))
        if "NBA Cup" in notes and "Championship" in notes:
            # played, but by NBA rule it never counts toward regular-season stats; keep a note for the board
            if (e.get("status") or {}).get("type", {}).get("completed"):
                cs = sorted(c["competitors"], key=lambda t: -int(t.get("score") or 0))
                skipped.append({"date": day.isoformat(), "label": "NBA Cup Championship",
                                "score": ", ".join("%s %s" % (t["team"].get("shortDisplayName") or t["team"]["abbreviation"], t.get("score")) for t in cs)})
            continue
        st = e["status"]["type"]
        if st["name"] in NOT_PLAYED:
            continue
        if not st.get("completed"):
            final = False
            continue
        box = get(BOX.format(g=e["id"]))
        time.sleep(0.2)
        for t in box["boxscore"].get("players", []):
            code = t["team"]["abbreviation"]
            code = TEAM.get(code, code)
            teams.append(code)
            s0 = t["statistics"][0]
            idx = {k: i for i, k in enumerate(s0["keys"])}
            for a in s0.get("athletes", []):
                s = a.get("stats") or []
                if a.get("didNotPlay") or not s:
                    continue
                ath = a["athlete"]
                num = lambda k: int(s[idx[k]] or 0) if s[idx[k]] not in ("", "--") else 0
                rows.append([ath["id"], ath["displayName"], code, (ath.get("position") or {}).get("abbreviation", ""),
                             num("points"), num("rebounds"), num("assists"), num("steals")])
    d = {"date": day.isoformat(), "final": final, "teams": teams, "rows": rows}
    if skipped:
        d["skipped"] = skipped
    os.makedirs(CACHE, exist_ok=True)
    json.dump(d, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    return d


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--refresh-days", type=int, default=3)
    a = ap.parse_args()
    end = today_et() - dt.timedelta(days=1)
    tg, gp, tot, info = defaultdict(int), defaultdict(int), defaultdict(lambda: [0, 0, 0, 0]), {}
    nights, snaps, not_final, excluded = [], [], [], []
    day = START
    while day <= end:
        d = load_day(day, (end - day).days < a.refresh_days)
        if not d["final"]:
            not_final.append(day.isoformat())
        excluded += d.get("skipped", [])
        if d["rows"]:
            for t in d["teams"]:
                tg[t] += 1
            for pid, name, team, pos, *v in d["rows"]:
                gp[pid] += 1
                info[pid] = (name, team, pos or (info.get(pid) or ("", "", ""))[2])
                for i in range(4):
                    tot[pid][i] += v[i]
            snap = {}
            for pid in gp:
                team = info[pid][1]
                snap[pid] = (gp[pid], gp[pid] >= (7 * tg[team] + 9) // 10, tuple(tot[pid]))
            nights.append(day.isoformat())
            snaps.append(snap)
        day += dt.timedelta(days=1)
    if not nights:
        sys.exit("no regular-season games found")

    # knots: last game night of each Mon-Sun week (week 1 = opening night to its Sunday), plus the latest night
    def week_end(ds):
        d0 = dt.date.fromisoformat(ds)
        return d0 + dt.timedelta(days=6 - d0.weekday())
    knots = [i for i, n in enumerate(nights) if i == len(nights) - 1 or week_end(nights[i + 1]) != week_end(n)]
    recent = list(range(max(0, len(nights) - 15), len(nights)))

    def ranked(si, ni):
        """qualified players that night, best first: [(pid, per_game)]"""
        r = [(pid, s[2][si] / s[0], s[2][si], s[0]) for pid, s in snaps[ni].items() if s[1]]
        r.sort(key=lambda x: (-x[1], -x[2], -x[3], info[x[0]][0]))
        return r

    out = {"updated": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "through": nights[-1],
           "opening": nights[0], "nights": nights, "knots": knots, "notFinal": not_final, "excluded": excluded,
           "games": sum(tg.values()) // 2, "top": TOP, "players": {}, "stats": {}}
    need = set()
    for si, key in enumerate(STATS):
        keep, floors = set(), []
        ranks = [ranked(si, ni) for ni in range(len(nights))]
        for ni in sorted(set(knots) | set(recent)):
            keep |= {p for p, *_ in ranks[ni][:TOP]}
        for ni, r in enumerate(ranks):
            floors.append(round((r[TOP - 1][1] + r[TOP][1]) / 2, 3) if len(r) > TOP else (round(r[-1][1] * 0.9, 3) if r else 0))
        series = {}
        for pid in keep:
            v, q = [], ""
            for s in snaps:
                rec = s.get(pid)
                v.append(round(rec[2][si] / rec[0], 2) if rec else None)
                q += "1" if rec and rec[1] else "0"
            series[pid] = {"v": v, "q": q}
        # current table: top 50 with rank a week ago and the leader's story
        now = ranks[-1]
        wk = max(i for i, n in enumerate(nights) if (dt.date.fromisoformat(nights[-1]) - dt.date.fromisoformat(n)).days >= 7) if len(nights) > 7 else 0
        old = {p: i + 1 for i, (p, *_) in enumerate(ranks[wk])}
        table = [[i + 1, pid, round(val, 2), g, t, old.get(pid)] for i, (pid, val, t, g) in enumerate(now[:50])]
        leader, run = now[0][0], 0
        for ni in range(len(nights) - 1, -1, -1):
            if ranks[ni] and ranks[ni][0][0] == leader:
                run = ni
            else:
                break
        since = nights[run]
        out["stats"][key] = {"label": STATS[key], "series": series, "floor": floors, "table": table, "weekAgo": nights[wk],
                             "leader": {"id": leader, "since": since,
                                        "days": (dt.date.fromisoformat(nights[-1]) - dt.date.fromisoformat(since)).days + 1,
                                        "lead": round(now[0][1] - now[1][1], 2),
                                        "different": len({r[0][0] for r in ranks if r})}}
        need |= keep | {r[1] for r in table}
    for pid in need:
        name, team, pos = info[pid]
        disp = NAMES.get(name, name)
        out["players"][pid] = [disp, surname(disp), team, pos]
    os.makedirs(OUT, exist_ok=True)
    json.dump(out, open(os.path.join(OUT, "latest.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("through", nights[-1], "| nights", len(nights), "| games", out["games"], "| not final", not_final or "none")
    for key in STATS:
        t = out["stats"][key]["table"][:3]
        print(" ", key, " | ".join("%d %s %.2f" % (r[0], out["players"][r[1]][0], r[2]) for r in t), "| leader", out["stats"][key]["leader"])
    print("latest.json", os.path.getsize(os.path.join(OUT, "latest.json")), "bytes")


if __name__ == "__main__":
    main()
