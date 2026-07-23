SELECT
    tournament,
    COUNT(*) AS matches,
    ROUND(AVG(total_goals), 3) AS goals_per_match,
    ROUND(AVG(abs_goal_diff), 3) AS mean_abs_goal_diff,
    ROUND(100.0 * AVG(close_match), 1) AS close_match_pct,
    ROUND(100.0 * AVG(blowout), 1) AS blowout_pct,
    ROUND(100.0 * AVG(scoreless), 1) AS scoreless_pct,
    ROUND(100.0 * AVG(draw_90), 1) AS draw_90_pct
FROM matches
GROUP BY tournament
ORDER BY tournament;

