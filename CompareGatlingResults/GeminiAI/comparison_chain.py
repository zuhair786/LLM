import json
import os
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate

GEMINI_OPENAI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"

COMPARISON_SYSTEM_PROMPT = """\
You are a senior performance engineer who specialises in analysing Gatling load-test reports.
You will receive two JSON summaries: one from a **Previous** test run and one from the **Latest** test run.

Your job is to produce a clear, actionable comparison report in Markdown covering:

1. **Overall Summary** - high-level comparison of total requests, throughput (req/s), overall mean response time, and failure rates.
2. **API-by-API Comparison** - for every API/request that appears in BOTH runs, compare:
   - Mean response time change (ms and %)
   - P95 / P99 latency change
   - Error-rate change
   - Throughput change (req/s)
3. **Improved APIs** - list APIs whose performance *improved* in the latest run (lower latency, fewer errors).
4. **Degraded APIs** - list APIs whose performance *degraded* (higher latency, more errors).
5. **New / Removed APIs** - note any APIs present in only one of the two runs.
6. **Recommendations** - concrete next-step suggestions based on the data.

Rules:
- Use tables where appropriate for readability.
- Always state absolute numbers AND percentage change.
- If an API's request count is very small (< 5), flag it as "low sample size – interpret with caution".
- Be concise but thorough.
"""

COMPARISON_USER_PROMPT = """\
## Previous Run
```json
{previous_report}
```

## Latest Run
```json
{latest_report}
```

Please provide a detailed comparison analysis.
"""


def build_comparison_chain(model_name: str = "gemini-2.0-flash", temperature: float = 0.2):
    """Create a LangChain runnable that compares two Gatling reports via Gemini's OpenAI-compatible API."""
    llm = ChatOpenAI(
        model=model_name,
        temperature=temperature,
        openai_api_key=os.getenv("GOOGLE_API_KEY"),
        openai_api_base=GEMINI_OPENAI_BASE_URL,
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", COMPARISON_SYSTEM_PROMPT),
        ("human", COMPARISON_USER_PROMPT),
    ])

    chain = prompt | llm
    return chain


def compare_reports(previous_summary: dict, latest_summary: dict,
                    model_name: str = "gemini-2.0-flash", temperature: float = 0.2) -> str:
    """Run the comparison chain and return the Markdown analysis."""
    chain = build_comparison_chain(model_name=model_name, temperature=temperature)

    response = chain.invoke({
        "previous_report": json.dumps(previous_summary, indent=2),
        "latest_report": json.dumps(latest_summary, indent=2),
    })

    return response.content
