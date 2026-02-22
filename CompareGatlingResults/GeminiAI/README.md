# Gatling Report Comparison LLM

An AI-powered tool that compares two Gatling load-test reports and produces a detailed performance analysis using LangChain and Google Gemini.

## What It Does

1. **Parses** the `index.html` and `stats.json` from each Gatling report to extract simulation metadata and per-API performance metrics.
2. **Compares** the previous and latest results, identifying improved APIs, degraded APIs, and overall trends.
3. **Sends** a structured prompt to Google Gemini (via LangChain) and returns a Markdown comparison report.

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

Copy the example environment file and add your Google API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
GOOGLE_API_KEY=your-google-api-key-here
```

Get a free API key at: https://aistudio.google.com/apikey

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
| `--model` | Google Gemini model name | `gemini-2.0-flash` |
| `--output` | Save Markdown report to file | *(prints to stdout)* |

### Examples

```bash
# Use defaults
python main.py

# Custom paths and save output
python main.py --previous ./run1 --latest ./run2 --output comparison.md

# Use a different model
python main.py --model gemini-2.5-pro-preview-05-06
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
