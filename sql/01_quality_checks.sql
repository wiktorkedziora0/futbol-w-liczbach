-- Kontrole jakości wykonywane po załadowaniu danych do SQLite.
SELECT
    tournament,
    COUNT(*) AS matches,
    SUM(CASE WHEN goals_home IS NULL OR goals_away IS NULL THEN 1 ELSE 0 END) AS missing_scores,
    SUM(CASE WHEN team_home = team_away THEN 1 ELSE 0 END) AS self_matches,
    COUNT(DISTINCT team_home || '|' || team_away || '|' || match_date) AS distinct_match_keys
FROM matches
GROUP BY tournament
ORDER BY tournament;

