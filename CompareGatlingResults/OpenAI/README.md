# Gatling Report Comparison LLM

An AI-powered tool that compares two Gatling load-test reports and produces a detailed performance analysis using LangChain and OpenAI.

## What It Does

1. **Parses** the `index.html` and `stats.json` from each Gatling report to extract simulation metadata and per-API performance metrics.
2. **Compares** the previous and latest results, identifying improved APIs, degraded APIs, and overall trends.
3. **Sends** a structured prompt to OpenAI (via LangChain) and returns a Markdown comparison report.

## Setup

```bash
# Create and activate virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## Configuration

Copy the example environment file and add your OpenAI API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
OPENAI_API_KEY=sk-your-key-here
```

## Usage

Place your Gatling report directories under `data/`:
```
data/
  previousResult/
    index.html
    js/stats.json
    js/global_stats.json
    ...
  latestResult/
    index.html
    js/stats.json
    js/global_stats.json
    ...
```

Run the comparison:

```bash
python main.py
```

### Options

| Flag | Description | Default |
|------|-------------|---------|
| `--previous` | Path to previous report directory | `data/previousResult` |
| `--latest` | Path to latest report directory | `data/latestResult` |
| `--model` | OpenAI model name | `gpt-4o` |
| `--output` | Save Markdown report to file | *(prints to stdout)* |

### Examples

```bash
# Use defaults
python main.py

# Custom paths and save output
python main.py --previous ./run1 --latest ./run2 --output comparison.md

# Use a different model
python main.py --model gpt-4o-mini
```

## Project Structure

```
CompareGatlingResults/
├── data/
│   ├── previousResult/    # Previous Gatling report
│   └── latestResult/      # Latest Gatling report
├── .env.example           # Environment variable template
├── .gitignore
├── requirements.txt       # Python dependencies
├── gatling_parser.py      # HTML/JSON parsing logic
├── comparison_chain.py    # LangChain prompt and chain
├── main.py                # CLI entry point
└── README.md
```
