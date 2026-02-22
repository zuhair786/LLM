"""
Gatling Report Comparison Tool
Reads two Gatling HTML reports (previous & latest), extracts performance
metrics, and uses LangChain + OpenAI to produce an AI-powered comparison.
"""

import argparse
import os
import sys

from dotenv import load_dotenv

from gatling_parser import build_report_summary
from comparison_chain import compare_reports


def main():
    load_dotenv()

    parser = argparse.ArgumentParser(
        description="Compare two Gatling load-test reports using LangChain + OpenAI"
    )
    parser.add_argument(
        "--previous", default="data/previousResult",
        help="Path to the previous Gatling report directory (default: data/previousResult)"
    )
    parser.add_argument(
        "--latest", default="data/latestResult",
        help="Path to the latest Gatling report directory (default: data/latestResult)"
    )
    parser.add_argument(
        "--model", default="gpt-4o",
        help="OpenAI model to use (default: gpt-4o)"
    )
    parser.add_argument(
        "--output", default=None,
        help="Optional file path to save the Markdown report"
    )
    args = parser.parse_args()

    if not os.getenv("OPENAI_API_KEY"):
        print("Error: OPENAI_API_KEY environment variable is not set.")
        print("Create a .env file with your key or export it in your shell.")
        sys.exit(1)

    for label, path in [("Previous", args.previous), ("Latest", args.latest)]:
        if not os.path.isdir(path):
            print(f"Error: {label} report directory not found: {path}")
            sys.exit(1)
        if not os.path.isfile(os.path.join(path, "index.html")):
            print(f"Error: {label} report directory missing index.html: {path}")
            sys.exit(1)

    print(f"Parsing previous report: {args.previous}")
    previous_summary = build_report_summary(args.previous)
    print(f"  -> Found {len(previous_summary['requests'])} API requests")

    print(f"Parsing latest report:   {args.latest}")
    latest_summary = build_report_summary(args.latest)
    print(f"  -> Found {len(latest_summary['requests'])} API requests")

    print(f"\nSending to OpenAI ({args.model}) for analysis...")
    report = compare_reports(
        previous_summary, latest_summary, model_name=args.model
    )

    print("\n" + "=" * 80)
    print(report)
    print("=" * 80)

    if args.output:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(report)
        print(f"\nReport saved to: {args.output}")


if __name__ == "__main__":
    main()
