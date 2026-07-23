from __future__ import annotations

import argparse
import hashlib
import json
import sqlite3
from pathlib import Path
from typing import Any

import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = ROOT / "data" / "raw" / "openfootball"
PROCESSED_DIR = ROOT / "data" / "processed"
YEARS = (1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026)
EXPECTED_MATCHES = {year: 64 for year in YEARS}
EXPECTED_MATCHES[2026] = 104


def normalize_stage(raw_round: str) -> tuple[str, bool]:
    value = raw_round.strip().lower()
    if value.startswith("matchday"):
        return "Group stage", True
    if value == "round of 32":
        return "Round of 32", False
    if value == "round of 16":
        return "Round of 16", False
    if value in {"quarter-final", "quarter-finals", "quarterfinals"}:
        return "Quarter-finals", False
    if value in {"semi-final", "semi-finals", "semifinals"}:
        return "Semi-finals", False
    if value == "final":
        return "Final", False
    if "third" in value:
        return "Third-place match", False
    raise ValueError(f"Nieznana runda: {raw_round!r}")


def score_pair(score: dict[str, Any], key: str) -> tuple[int, int] | None:
    value = score.get(key)
    if value is None:
        return None
    if not isinstance(value, list) or len(value) != 2:
        raise ValueError(f"Niepoprawny wynik {key}: {value!r}")
    return int(value[0]), int(value[1])


def parse_match(year: int, index: int, match: dict[str, Any]) -> dict[str, Any]:
    stage, is_group = normalize_stage(str(match["round"]))
    score = match["score"]
    regulation = score_pair(score, "ft")
    if regulation is None:
        raise ValueError(f"Brak wyniku ft: {year}, mecz {index + 1}")
    extra_time = score_pair(score, "et")
    penalties = score_pair(score, "p")
    final_score = extra_time or regulation

    home, away = final_score
    reg_home, reg_away = regulation
    return {
        "match_id": f"{year}-{index + 1:03d}",
        "tournament": year,
        "match_number": int(match.get("num", index + 1)),
        "match_date": match["date"],
        "raw_round": match["round"],
        "stage": stage,
        "is_group_stage": int(is_group),
        "team_home": match["team1"],
        "team_away": match["team2"],
        "goals_home": home,
        "goals_away": away,
        "regulation_goals_home": reg_home,
        "regulation_goals_away": reg_away,
        "went_to_extra_time": int(extra_time is not None),
        "went_to_penalties": int(penalties is not None),
        "penalties_home": penalties[0] if penalties else None,
        "penalties_away": penalties[1] if penalties else None,
        "total_goals": home + away,
        "abs_goal_diff": abs(home - away),
        "close_match": int(abs(home - away) <= 1),
        "blowout": int(abs(home - away) >= 3),
        "scoreless": int(home + away == 0),
        "draw_90": int(reg_home == reg_away),
        "venue": match.get("ground"),
    }


def load_tournament(path: Path, year: int) -> tuple[list[dict[str, Any]], str]:
    raw = path.read_bytes()
    checksum = hashlib.sha256(raw).hexdigest()
    payload = json.loads(raw.decode("utf-8-sig"))
    rows = [parse_match(year, index, match) for index, match in enumerate(payload["matches"])]
    return rows, checksum


def validate(df: pd.DataFrame) -> None:
    counts = df.groupby("tournament").size().to_dict()
    if counts != EXPECTED_MATCHES:
        raise ValueError(f"Nieoczekiwana liczba meczów: {counts}")
    if df["match_id"].duplicated().any():
        raise ValueError("Zduplikowane match_id")
    if df[["goals_home", "goals_away"]].isna().any().any():
        raise ValueError("Brakujące wyniki")
    if (df["team_home"] == df["team_away"]).any():
        raise ValueError("Drużyna gra sama ze sobą")
    if (df[["goals_home", "goals_away", "total_goals", "abs_goal_diff"]] < 0).any().any():
        raise ValueError("Ujemne wartości bramkowe")
    calculated = df["goals_home"] + df["goals_away"]
    if not calculated.equals(df["total_goals"]):
        raise ValueError("Niespójna liczba bramek")


def build_dataset() -> pd.DataFrame:
    rows: list[dict[str, Any]] = []
    checksums: list[dict[str, Any]] = []
    for year in YEARS:
        path = RAW_DIR / f"worldcup-{year}.json"
        if not path.exists():
            raise FileNotFoundError(f"Brak pliku źródłowego: {path}")
        tournament_rows, checksum = load_tournament(path, year)
        rows.extend(tournament_rows)
        checksums.append(
            {
                "tournament": year,
                "file": path.relative_to(ROOT).as_posix(),
                "sha256": checksum,
                "matches": len(tournament_rows),
            }
        )

    df = pd.DataFrame(rows).sort_values(["tournament", "match_number"]).reset_index(drop=True)
    validate(df)

    PROCESSED_DIR.mkdir(parents=True, exist_ok=True)
    df.to_csv(PROCESSED_DIR / "matches.csv", index=False)
    pd.DataFrame(checksums).to_csv(PROCESSED_DIR / "source_manifest.csv", index=False)

    db_path = PROCESSED_DIR / "worldcup.db"
    with sqlite3.connect(db_path) as connection:
        df.to_sql("matches", connection, if_exists="replace", index=False)
        connection.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_matches_id ON matches(match_id)")
        connection.execute(
            "CREATE INDEX IF NOT EXISTS idx_matches_tournament_stage "
            "ON matches(tournament, stage)"
        )
    return df


def main() -> None:
    parser = argparse.ArgumentParser(description="Buduje oczyszczony zbiór meczów mundialowych.")
    parser.parse_args()
    df = build_dataset()
    print(
        f"Zapisano {len(df)} meczów z {df['tournament'].nunique()} turniejów "
        f"do {PROCESSED_DIR.relative_to(ROOT)}."
    )


if __name__ == "__main__":
    main()

