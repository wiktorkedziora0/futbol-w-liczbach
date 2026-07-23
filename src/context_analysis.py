from __future__ import annotations

from pathlib import Path

import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
CONTEXT_PATH = ROOT / "data" / "raw" / "context" / "worldcup_2026_teams.csv"
PROCESSED_DIR = ROOT / "data" / "processed"

# Rzeczywista liczba uczestników z każdej konfederacji w turnieju finałowym.
TEAMS_2022 = {
    "AFC": 6,
    "CAF": 5,
    "CONCACAF": 4,
    "CONMEBOL": 4,
    "OFC": 0,
    "UEFA": 13,
}


def load_context() -> pd.DataFrame:
    context = pd.read_csv(CONTEXT_PATH)
    if len(context) != 48 or context["team"].duplicated().any():
        raise ValueError("Kontekst 2026 musi zawierać 48 unikalnych drużyn.")
    return context


def team_performance(matches: pd.DataFrame, context: pd.DataFrame) -> pd.DataFrame:
    matches = matches[matches["tournament"].eq(2026)].copy()
    records: list[dict[str, int | str]] = []
    for row in context.itertuples(index=False):
        group_home = matches[matches["is_group_stage"].eq(1) & matches["team_home"].eq(row.team)]
        group_away = matches[matches["is_group_stage"].eq(1) & matches["team_away"].eq(row.team)]

        points = 0
        goals_for = 0
        goals_against = 0
        blowout_losses = 0
        for match in group_home.itertuples(index=False):
            goals_for += match.goals_home
            goals_against += match.goals_away
            points += 3 if match.goals_home > match.goals_away else int(match.goals_home == match.goals_away)
            blowout_losses += int(match.goals_away - match.goals_home >= 3)
        for match in group_away.itertuples(index=False):
            goals_for += match.goals_away
            goals_against += match.goals_home
            points += 3 if match.goals_away > match.goals_home else int(match.goals_home == match.goals_away)
            blowout_losses += int(match.goals_home - match.goals_away >= 3)

        stages = set(matches.loc[
            matches["team_home"].eq(row.team) | matches["team_away"].eq(row.team),
            "stage",
        ])
        records.append(
            {
                "team": row.team,
                "confederation": row.confederation,
                "fifa_rank": row.fifa_rank,
                "group_points": points,
                "group_goal_difference": goals_for - goals_against,
                "blowout_losses": blowout_losses,
                "reached_round_of_32": int("Round of 32" in stages),
                "reached_round_of_16": int("Round of 16" in stages),
            }
        )
    return pd.DataFrame(records)


def mark_expansion_cohort(performance: pd.DataFrame) -> pd.DataFrame:
    result = performance.copy()
    result["teams_2022"] = result["confederation"].map(TEAMS_2022)
    teams_2026 = result.groupby("confederation")["team"].transform("size")
    result["teams_2026"] = teams_2026
    result["additional_slots"] = result["teams_2026"] - result["teams_2022"]
    result["rank_within_confederation"] = result.groupby("confederation")["fifa_rank"].rank(
        method="first", ascending=False
    )
    result["simulated_additional_cohort"] = (
        result["rank_within_confederation"] <= result["additional_slots"]
    ).astype(int)
    return result


def rank_gap_summary(matches: pd.DataFrame, context: pd.DataFrame) -> pd.DataFrame:
    ranks = context.set_index("team")["fifa_rank"]
    groups = matches[
        matches["tournament"].eq(2026) & matches["is_group_stage"].eq(1)
    ].copy()
    groups["rank_gap"] = (
        groups["team_home"].map(ranks) - groups["team_away"].map(ranks)
    ).abs()
    groups["rank_gap_group"] = groups["rank_gap"].map(
        lambda value: "Poniżej 20 miejsc" if value < 20 else "Co najmniej 20 miejsc"
    )
    return (
        groups.groupby("rank_gap_group", as_index=False)
        .agg(matches=("match_id", "size"), blowouts=("blowout", "sum"))
        .assign(blowout_pct=lambda frame: 100 * frame["blowouts"] / frame["matches"])
    )


def confederation_summary(cohort: pd.DataFrame) -> pd.DataFrame:
    return (
        cohort.groupby("confederation", as_index=False)
        .agg(
            teams_2022=("teams_2022", "first"),
            teams_2026=("teams_2026", "first"),
            additional_slots=("additional_slots", "first"),
            reached_round_of_32=("reached_round_of_32", "sum"),
            reached_round_of_16=("reached_round_of_16", "sum"),
        )
        .assign(
            round_of_32_pct=lambda frame: 100
            * frame["reached_round_of_32"]
            / frame["teams_2026"]
        )
    )


def build_context_outputs(matches: pd.DataFrame) -> dict[str, pd.DataFrame]:
    context = load_context()
    performance = mark_expansion_cohort(team_performance(matches, context))
    confederations = confederation_summary(performance)
    rank_gaps = rank_gap_summary(matches, context)
    simulated = performance[performance["simulated_additional_cohort"].eq(1)].copy()
    expansion = (
        simulated.groupby("confederation", as_index=False)
        .agg(
            simulated_additional_teams=("team", "size"),
            reached_round_of_32=("reached_round_of_32", "sum"),
            reached_round_of_16=("reached_round_of_16", "sum"),
        )
    )

    outputs = {
        "team_context_performance.csv": performance,
        "rank_gap_summary.csv": rank_gaps,
        "confederation_summary.csv": confederations,
        "expansion_cohort_summary.csv": expansion,
    }
    for name, frame in outputs.items():
        frame.to_csv(PROCESSED_DIR / name, index=False)
    return outputs
