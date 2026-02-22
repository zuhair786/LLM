import json
import os
from pathlib import Path
from bs4 import BeautifulSoup


def extract_simulation_metadata(index_html_path: str) -> dict:
    """Extract simulation name, Gatling version, and run timestamps from index.html."""
    with open(index_html_path, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    metadata = {}

    title_tag = soup.find("title")
    if title_tag:
        metadata["page_title"] = title_tag.get_text(strip=True)

    onglet_div = soup.find("div", class_="onglet")
    if onglet_div:
        metadata["simulation_name"] = onglet_div.get_text(strip=True)

    version_spans = soup.find_all("span", class_="simulation-information-item")
    for span in version_spans:
        label_el = span.find("span", class_="simulation-information-label")
        if label_el:
            label = label_el.get_text(strip=True).rstrip(":")
            value_el = label_el.find_next_sibling("span")
            if value_el:
                metadata[label.lower().replace(" ", "_")] = value_el.get_text(strip=True)

    return metadata


def parse_stats_json(report_dir: str) -> dict:
    """Load and parse the stats.json from a Gatling report directory."""
    stats_path = os.path.join(report_dir, "js", "stats.json")
    with open(stats_path, "r", encoding="utf-8") as f:
        return json.load(f)


def parse_global_stats(report_dir: str) -> dict:
    """Load the global_stats.json summary."""
    path = os.path.join(report_dir, "js", "global_stats.json")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def _flatten_requests(node: dict, results: list, parent_path: str = ""):
    """Recursively walk the stats tree and collect all REQUEST-type entries."""
    node_type = node.get("type")
    name = node.get("name", "")

    if node_type == "REQUEST":
        stats = node.get("stats", {})
        results.append({
            "name": name,
            "path": node.get("path", ""),
            "total_requests": stats.get("numberOfRequests", {}).get("total", 0),
            "ok_requests": stats.get("numberOfRequests", {}).get("ok", 0),
            "ko_requests": stats.get("numberOfRequests", {}).get("ko", 0),
            "mean_response_time_ms": stats.get("meanResponseTime", {}).get("total", 0),
            "min_response_time_ms": stats.get("minResponseTime", {}).get("total", 0),
            "max_response_time_ms": stats.get("maxResponseTime", {}).get("total", 0),
            "std_deviation_ms": stats.get("standardDeviation", {}).get("total", 0),
            "p50_ms": stats.get("percentiles1", {}).get("total", 0),
            "p75_ms": stats.get("percentiles2", {}).get("total", 0),
            "p95_ms": stats.get("percentiles3", {}).get("total", 0),
            "p99_ms": stats.get("percentiles4", {}).get("total", 0),
            "requests_per_sec": stats.get("meanNumberOfRequestsPerSecond", {}).get("total", 0),
            "success_rate_pct": round(
                (stats.get("numberOfRequests", {}).get("ok", 0)
                 / max(stats.get("numberOfRequests", {}).get("total", 1), 1)) * 100, 2
            ),
        })

    for child in node.get("contents", {}).values():
        _flatten_requests(child, results, name)


def extract_request_stats(report_dir: str) -> list[dict]:
    """Return a flat list of per-request performance metrics from a report."""
    stats_data = parse_stats_json(report_dir)
    requests = []
    _flatten_requests(stats_data, requests)
    return requests


def build_report_summary(report_dir: str) -> dict:
    """Build a complete summary dict for one Gatling report (metadata + stats)."""
    index_path = os.path.join(report_dir, "index.html")
    metadata = extract_simulation_metadata(index_path)
    global_stats = parse_global_stats(report_dir)
    request_stats = extract_request_stats(report_dir)

    overall = {
        "total_requests": global_stats.get("numberOfRequests", {}).get("total", 0),
        "ok_requests": global_stats.get("numberOfRequests", {}).get("ok", 0),
        "ko_requests": global_stats.get("numberOfRequests", {}).get("ko", 0),
        "mean_response_time_ms": global_stats.get("meanResponseTime", {}).get("total", 0),
        "p50_ms": global_stats.get("percentiles1", {}).get("total", 0),
        "p75_ms": global_stats.get("percentiles2", {}).get("total", 0),
        "p95_ms": global_stats.get("percentiles3", {}).get("total", 0),
        "p99_ms": global_stats.get("percentiles4", {}).get("total", 0),
        "requests_per_sec": global_stats.get("meanNumberOfRequestsPerSecond", {}).get("total", 0),
    }

    return {
        "metadata": metadata,
        "overall": overall,
        "requests": request_stats,
    }
