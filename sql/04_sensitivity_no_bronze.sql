-- Test wrażliwości: mecz o trzecie miejsce bywa nietypowy sportowo.
-- Porównujemy wspólne rundy pucharowe po jego wyłączeniu.
SELECT
    tournament,
    COUNT(*) AS matches,
    ROUND(AVG(total_goals), 3) AS goals_per_match,
    ROUND(AVG(abs_goal_diff), 3) AS mean_abs_goal_diff,
    ROUND(100.0 * AVG(close_match), 1) AS close_match_pct,
    ROUND(100.0 * AVG(blowout), 1) AS blowout_pct
FROM matches
WHERE tournament IN (2022, 2026)
  AND is_group_stage = 0
  AND stage NOT IN ('Round of 32', 'Third-place match')
GROUP BY tournament
ORDER BY tournament;

