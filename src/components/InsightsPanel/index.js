import React from "react";
import "./index.css";

export default function InsightsPanel({ insights }) {
    if (!insights || insights.total === 0) {
        return (
            <div className="insights-card">
                <h3>Insights</h3>
                <p>No tasks yet. Add some to view insights here.</p>
            </div>
        );
    }

    const { summary, total, byPriority, dueSoon } = insights;

    return (
        <div className="insights-card">
            <h3 className="main-heading">Overview</h3>
            <p className="summary-text">{summary}</p>

            <ul className="overview-list">
                <li><span>Total tasks:</span> {total}</li>
                <li className="high"><span>High:</span> {byPriority.High || 0}</li>
                <li className="medium"><span>Medium:</span> {byPriority.Medium || 0}</li>
                <li className="low"><span>Low:</span> {byPriority.Low || 0}</li>
                <li><span>Due soon:</span> {dueSoon}</li>
            </ul>
        </div>
    );
}
