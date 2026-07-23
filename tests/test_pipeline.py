import json
import unittest
from pathlib import Path

import pandas as pd

from src.pipeline import EXPECTED_MATCHES, RAW_DIR, YEARS, normalize_stage, parse_match
from src.context_analysis import build_context_outputs, load_context


class StageNormalizationTests(unittest.TestCase):
    def test_group_stage(self):
        self.assertEqual(normalize_stage("Matchday 12"), ("Group stage", True))

    def test_round_variants(self):
        self.assertEqual(normalize_stage("Quarterfinals"), ("Quarter-finals", False))
        self.assertEqual(normalize_stage("Quarter-final"), ("Quarter-finals", False))
        self.assertEqual(normalize_stage("Semi-finals"), ("Semi-finals", False))


class ScoreParsingTests(unittest.TestCase):
    def test_extra_time_replaces_regulation_score(self):
        match = {
            "round": "Final",
            "date": "2026-07-19",
            "team1": "Spain",
            "team2": "Argentina",
            "score": {"ft": [0, 0], "et": [1, 0]},
        }
        row = parse_match(2026, 103, match)
        self.assertEqual((row["goals_home"], row["goals_away"]), (1, 0))
        self.assertEqual(row["draw_90"], 1)
        self.assertEqual(row["went_to_extra_time"], 1)

    def test_penalty_shootout_is_not_added_to_goals(self):
        match = {
            "round": "Final",
            "date": "2022-12-18",
            "team1": "Argentina",
            "team2": "France",
            "score": {"ft": [2, 2], "et": [3, 3], "p": [4, 2]},
        }
        row = parse_match(2022, 63, match)
        self.assertEqual(row["total_goals"], 6)
        self.assertEqual(row["abs_goal_diff"], 0)
        self.assertEqual(row["went_to_penalties"], 1)


class RawSnapshotTests(unittest.TestCase):
    def test_expected_number_of_matches(self):
        for year in YEARS:
            path: Path = RAW_DIR / f"worldcup-{year}.json"
            payload = json.loads(path.read_text(encoding="utf-8-sig"))
            self.assertEqual(len(payload["matches"]), EXPECTED_MATCHES[year], year)

    def test_2026_context_has_every_team_once(self):
        context = load_context()
        self.assertEqual(len(context), 48)
        self.assertFalse(context["team"].duplicated().any())


class ContextAnalysisTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        matches = pd.read_csv(Path("data/processed/matches.csv"))
        cls.outputs = build_context_outputs(matches)

    def test_rank_gap_concentrates_blowouts(self):
        summary = self.outputs["rank_gap_summary.csv"].set_index("rank_gap_group")
        self.assertEqual(int(summary.loc["Co najmniej 20 miejsc", "blowouts"]), 17)
        self.assertEqual(int(summary["blowouts"].sum()), 18)

    def test_simulated_expansion_cohort_totals(self):
        summary = self.outputs["expansion_cohort_summary.csv"]
        self.assertEqual(int(summary["simulated_additional_teams"].sum()), 16)
        self.assertEqual(int(summary["reached_round_of_32"].sum()), 7)
        self.assertEqual(int(summary["reached_round_of_16"].sum()), 1)


if __name__ == "__main__":
    unittest.main()
