WITH scoped AS (
    SELECT
        *,
        CASE
            WHEN is_group_stage = 1 THEN 'group_stage'
            WHEN stage = 'Round of 32' THEN 'round_of_32'
            ELSE 'common_knockout'
        END AS comparison_scope
    FROM matches
    WHERE tournament IN (2022, 2026)
)
SELECT
    tournament,
    comparison_scope,
    COUNT(*) AS matches,
    ROUND(AVG(total_goals), 3) AS goals_per_match,
    ROUND(AVG(abs_goal_diff), 3) AS mean_abs_goal_diff,
    ROUND(100.0 * AVG(close_match), 1) AS close_match_pct,
    ROUND(100.0 * AVG(blowout), 1) AS blowout_pct,
    ROUND(100.0 * AVG(scoreless), 1) AS scoreless_pct,
    ROUND(100.0 * AVG(draw_90), 1) AS draw_90_pct
FROM scoped
GROUP BY tournament, comparison_scope
ORDER BY tournament, comparison_scope;

