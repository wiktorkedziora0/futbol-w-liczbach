import json
import unittest
from pathlib import Path

from src.pipeline import EXPECTED_MATCHES, RAW_DIR, YEARS, normalize_stage, parse_match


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


if __name__ == "__main__":
    unittest.main()

