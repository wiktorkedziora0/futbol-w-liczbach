from __future__ import annotations

import sqlite3
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

from context_analysis import build_context_outputs


ROOT = Path(__file__).resolve().parents[1]
PROCESSED_DIR = ROOT / "data" / "processed"
VIS_DIR = ROOT / "visualizations"
SQL_DIR = ROOT / "sql"
NAVY = "#0B1930"
BLUE = "#2F80ED"
GOLD = "#F2C94C"
RED = "#EB5757"
TEAL = "#27AE9B"
GREY = "#A9B4C5"
WHITE = "#F7F9FC"

METRICS = {
    "total_goals": "Gole na mecz",
    "abs_goal_diff": "Średnia różnica bramek",
    "close_match": "Mecze różnicą ≤1",
    "blowout": "Mecze różnicą ≥3",
    "scoreless": "Mecze bez bramek",
    "draw_90": "Remisy po 90 min",
}


def set_style() -> None:
    plt.rcParams.update(
        {
            "figure.facecolor": WHITE,
            "axes.facecolor": WHITE,
            "axes.edgecolor": "#D8DEE9",
            "axes.labelcolor": NAVY,
            "axes.titlecolor": NAVY,
            "text.color": NAVY,
            "xtick.color": "#526178",
            "ytick.color": "#526178",
            "font.family": "DejaVu Sans",
            "font.size": 10,
            "axes.titleweight": "bold",
            "axes.grid": True,
            "grid.alpha": 0.18,
            "grid.color": "#526178",
        }
    )


def query_csv(connection: sqlite3.Connection, sql_name: str, output_name: str) -> pd.DataFrame:
    query = (SQL_DIR / sql_name).read_text(encoding="utf-8")
    frame = pd.read_sql_query(query, connection)
    frame.to_csv(PROCESSED_DIR / output_name, index=False)
    return frame


def scope_mask(df: pd.DataFrame, scope: str) -> pd.Series:
    if scope == "overall":
        return pd.Series(True, index=df.index)
    if scope == "group_stage":
        return df["is_group_stage"].eq(1)
    if scope == "common_knockout":
        return df["is_group_stage"].eq(0) & df["stage"].ne("Round of 32")
    if scope == "round_of_32":
        return df["stage"].eq("Round of 32")
    raise ValueError(scope)


def bootstrap_differences(
    df: pd.DataFrame, iterations: int = 20_000, seed: int = 20260723
) -> pd.DataFrame:
    rng = np.random.default_rng(seed)
    records: list[dict[str, float | int | str]] = []
    scopes = ("overall", "group_stage", "common_knockout")

    for scope in scopes:
        scoped = df[scope_mask(df, scope) & df["tournament"].isin([2022, 2026])]
        a = scoped[scoped["tournament"].eq(2022)]
        b = scoped[scoped["tournament"].eq(2026)]
        for metric in METRICS:
            values_a = a[metric].to_numpy(dtype=float)
            values_b = b[metric].to_numpy(dtype=float)
            observed = float(values_b.mean() - values_a.mean())
            sampled_a = rng.choice(values_a, size=(iterations, len(values_a)), replace=True).mean(axis=1)
            sampled_b = rng.choice(values_b, size=(iterations, len(values_b)), replace=True).mean(axis=1)
            differences = sampled_b - sampled_a
            low, high = np.quantile(differences, [0.025, 0.975])

            pooled = np.concatenate([values_a, values_b])
            permuted = np.empty(iterations)
            for index in range(iterations):
                shuffled = rng.permutation(pooled)
                permuted[index] = shuffled[len(values_a) :].mean() - shuffled[: len(values_a)].mean()
            p_value = float((np.abs(permuted) >= abs(observed)).mean())
            records.append(
                {
                    "scope": scope,
                    "metric": metric,
                    "n_2022": len(values_a),
                    "n_2026": len(values_b),
                    "value_2022": values_a.mean(),
                    "value_2026": values_b.mean(),
                    "difference_2026_minus_2022": observed,
                    "ci_95_low": float(low),
                    "ci_95_high": float(high),
                    "permutation_p_value": p_value,
                }
            )
    result = pd.DataFrame(records)
    result.to_csv(PROCESSED_DIR / "bootstrap_comparison.csv", index=False)
    return result


def historical_plot(summary: pd.DataFrame) -> None:
    fig, axes = plt.subplots(2, 2, figsize=(14, 9))
    specs = [
        ("goals_per_match", "Gole na mecz", False),
        ("mean_abs_goal_diff", "Średnia bezwzględna różnica bramek", False),
        ("close_match_pct", "Mecze zakończone różnicą ≤1", True),
        ("blowout_pct", "Mecze zakończone różnicą ≥3", True),
    ]
    years = summary["tournament"]
    for axis, (column, title, percent) in zip(axes.flat, specs):
        axis.plot(years, summary[column], color=BLUE, marker="o", linewidth=2.4)
        axis.scatter(
            [2026],
            [summary.loc[summary["tournament"].eq(2026), column].iloc[0]],
            s=110,
            color=GOLD,
            edgecolor=NAVY,
            linewidth=1.2,
            zorder=4,
        )
        axis.set_title(title, loc="left")
        axis.set_xticks(years)
        axis.spines[["top", "right"]].set_visible(False)
        if percent:
            axis.set_ylabel("% meczów")
        axis.annotate(
            f"{summary.loc[summary['tournament'].eq(2026), column].iloc[0]:.1f}"
            + ("%" if percent else ""),
            xy=(2026, summary.loc[summary["tournament"].eq(2026), column].iloc[0]),
            xytext=(-4, 13),
            textcoords="offset points",
            ha="center",
            weight="bold",
        )
    fig.suptitle("Czy mundial 2026 odstawał od poprzednich edycji?", fontsize=20, weight="bold", x=0.06, ha="left")
    fig.text(
        0.06,
        0.93,
        "Męskie mistrzostwa świata, 1998–2026 • wynik po dogrywce, bez serii karnych",
        color="#526178",
        fontsize=11,
    )
    fig.text(0.06, 0.02, "Źródło: OpenFootball • analiza własna", color="#68758A", fontsize=9)
    fig.tight_layout(rect=(0.04, 0.05, 0.99, 0.90))
    fig.savefig(VIS_DIR / "01_historyczne_porownanie.png", dpi=180, bbox_inches="tight")
    plt.close(fig)


def scope_comparison_plot(df: pd.DataFrame) -> None:
    rows: list[dict[str, float | int | str]] = []
    for scope in ("overall", "group_stage", "common_knockout"):
        scoped = df[scope_mask(df, scope) & df["tournament"].isin([2022, 2026])]
        for year, group in scoped.groupby("tournament"):
            rows.append(
                {
                    "scope": scope,
                    "tournament": year,
                    "goals": group["total_goals"].mean(),
                    "goal_diff": group["abs_goal_diff"].mean(),
                    "close": 100 * group["close_match"].mean(),
                    "blowout": 100 * group["blowout"].mean(),
                }
            )
    chart = pd.DataFrame(rows)
    labels = {"overall": "Cały turniej", "group_stage": "Faza grupowa", "common_knockout": "1/8 finału → finał"}
    specs = [
        ("goals", "Gole na mecz", ""),
        ("goal_diff", "Średnia różnica bramek", ""),
        ("close", "Mecze różnicą ≤1", "%"),
        ("blowout", "Mecze różnicą ≥3", "%"),
    ]
    fig, axes = plt.subplots(2, 2, figsize=(14, 9))
    x = np.arange(3)
    width = 0.34
    for axis, (metric, title, suffix) in zip(axes.flat, specs):
        for offset, year, color in [(-width / 2, 2022, GREY), (width / 2, 2026, BLUE)]:
            values = [
                chart[(chart["scope"].eq(scope)) & (chart["tournament"].eq(year))][metric].iloc[0]
                for scope in labels
            ]
            bars = axis.bar(x + offset, values, width, label=str(year), color=color)
            axis.bar_label(bars, labels=[f"{value:.2f}{suffix}" for value in values], padding=3, fontsize=9)
        axis.set_title(title, loc="left")
        axis.set_xticks(x, labels.values())
        axis.spines[["top", "right"]].set_visible(False)
        axis.margins(y=0.18)
    axes[0, 0].legend(frameon=False, ncols=2, loc="upper right")
    fig.suptitle("2022 vs 2026: format trzeba porównywać etapami", fontsize=20, weight="bold", x=0.06, ha="left")
    fig.text(
        0.06,
        0.93,
        "Nowa 1/16 finału nie jest częścią porównania wspólnych rund pucharowych",
        color="#526178",
        fontsize=11,
    )
    fig.text(0.06, 0.02, "Źródło: OpenFootball • analiza własna", color="#68758A", fontsize=9)
    fig.tight_layout(rect=(0.04, 0.05, 0.99, 0.90))
    fig.savefig(VIS_DIR / "02_porownanie_etapami.png", dpi=180, bbox_inches="tight")
    plt.close(fig)


def distribution_plot(df: pd.DataFrame) -> None:
    fig, axis = plt.subplots(figsize=(12, 7))
    bins = np.arange(-0.5, max(df["abs_goal_diff"].max(), 6) + 1.5, 1)
    for year, color in [(2022, GREY), (2026, BLUE)]:
        values = df.loc[df["tournament"].eq(year), "abs_goal_diff"]
        weights = np.ones(len(values)) / len(values) * 100
        axis.hist(values, bins=bins, weights=weights, alpha=0.68, color=color, label=str(year), rwidth=0.82)
    axis.set_title("Rozkład różnicy bramek", loc="left", fontsize=18)
    axis.set_xlabel("Bezwzględna różnica bramek")
    axis.set_ylabel("% meczów")
    axis.set_xticks(range(int(df["abs_goal_diff"].max()) + 1))
    axis.legend(frameon=False, title="Mundial")
    axis.spines[["top", "right"]].set_visible(False)
    fig.text(0.10, 0.02, "Wynik po dogrywce, bez serii karnych • źródło: OpenFootball", color="#68758A", fontsize=9)
    fig.tight_layout(rect=(0.03, 0.06, 0.98, 0.98))
    fig.savefig(VIS_DIR / "03_rozklad_roznicy_bramek.png", dpi=180, bbox_inches="tight")
    plt.close(fig)


def stage_plot(df: pd.DataFrame) -> None:
    order = ["Group stage", "Round of 32", "Round of 16", "Quarter-finals", "Semi-finals", "Third-place match", "Final"]
    data = (
        df[df["tournament"].eq(2026)]
        .groupby("stage", as_index=False)
        .agg(
            matches=("match_id", "size"),
            goals_per_match=("total_goals", "mean"),
            mean_goal_diff=("abs_goal_diff", "mean"),
            close_pct=("close_match", lambda values: 100 * values.mean()),
        )
        .set_index("stage")
        .reindex(order)
        .dropna()
        .reset_index()
    )
    fig, axis = plt.subplots(figsize=(13, 7))
    x = np.arange(len(data))
    bars = axis.bar(x, data["goals_per_match"], color=[TEAL if stage != "Round of 32" else GOLD for stage in data["stage"]])
    axis.bar_label(bars, labels=[f"{value:.2f}" for value in data["goals_per_match"]], padding=4, weight="bold")
    stage_labels = {
        "Group stage": "Faza grupowa",
        "Round of 32": "1/16 finału",
        "Round of 16": "1/8 finału",
        "Quarter-finals": "Ćwierćfinały",
        "Semi-finals": "Półfinały",
        "Third-place match": "Mecz o 3. miejsce",
        "Final": "Finał",
    }
    labels = [
        f"{stage_labels[stage]}\n(n={int(matches)})"
        for stage, matches in zip(data["stage"], data["matches"])
    ]
    axis.set_xticks(x, labels)
    axis.set_ylabel("Gole na mecz")
    axis.set_title("Mundial 2026: wyniki zależały od rundy", loc="left", fontsize=18)
    axis.spines[["top", "right"]].set_visible(False)
    axis.margins(y=0.18)
    fig.text(0.10, 0.02, "Źródło: OpenFootball • analiza własna", color="#68758A", fontsize=9)
    fig.tight_layout(rect=(0.03, 0.06, 0.98, 0.98))
    fig.savefig(VIS_DIR / "04_mundial_2026_wedlug_rundy.png", dpi=180, bbox_inches="tight")
    plt.close(fig)


def main() -> None:
    set_style()
    VIS_DIR.mkdir(parents=True, exist_ok=True)
    db_path = PROCESSED_DIR / "worldcup.db"
    if not db_path.exists():
        raise FileNotFoundError("Najpierw uruchom: python src/pipeline.py")

    with sqlite3.connect(db_path) as connection:
        quality = query_csv(connection, "01_quality_checks.sql", "quality_checks.csv")
        summary = query_csv(connection, "02_tournament_metrics.sql", "tournament_metrics.csv")
        query_csv(connection, "03_scope_comparison.sql", "scope_comparison.csv")
        query_csv(connection, "04_sensitivity_no_bronze.sql", "sensitivity_no_bronze.csv")
        df = pd.read_sql_query("SELECT * FROM matches", connection)

    if quality["missing_scores"].sum() or quality["self_matches"].sum():
        raise ValueError("Kontrola jakości SQL wykryła błędy.")
    if not (quality["matches"] == quality["distinct_match_keys"]).all():
        raise ValueError("Kontrola jakości SQL wykryła zduplikowane klucze meczów.")

    bootstrap = bootstrap_differences(df)
    build_context_outputs(df)
    historical_plot(summary)
    scope_comparison_plot(df)
    distribution_plot(df)
    stage_plot(df)
    print(f"Zapisano wyniki w {PROCESSED_DIR.relative_to(ROOT)} i wykresy w {VIS_DIR.relative_to(ROOT)}.")


if __name__ == "__main__":
    main()
