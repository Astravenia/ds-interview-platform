export function filterQuestions(qs,topic,type){return qs.filter(q=>(topic==="all"||q.topic===topic)&&(type==="all"||q.type===type))}
export function gradeChoice(q,choice){if(q.type!=="choice"||!Number.isInteger(choice)||choice<0||choice>=q.options.length)throw new Error("Select an answer");return {correct:choice===q.answer,explanation:q.explanation}}
export function progress(qs,attempts){const ids=new Set(qs.map(q=>q.id));const entries=Object.entries(attempts).filter(([id])=>ids.has(id));return {completed:entries.length,total:qs.length,correct:entries.filter(([,v])=>v==="correct").length}}
export const questions = [
  {
    "id": "sql-1",
    "topic": "SQL",
    "type": "choice",
    "difficulty": "Easy",
    "prompt": "Which clause filters groups after aggregation?",
    "options": [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "JOIN"
    ],
    "answer": 1,
    "explanation": "HAVING filters aggregated groups. WHERE filters rows before aggregation."
  },
  {
    "id": "sql-2",
    "topic": "SQL",
    "type": "coding",
    "difficulty": "Medium",
    "prompt": "Given orders(user_id, order_date, revenue), return each user's total revenue for 2025, sorted descending. Assume order_date is a DATE.",
    "solution": "SELECT user_id, SUM(revenue) AS total_revenue\nFROM orders\nWHERE order_date >= '2025-01-01' AND order_date < '2026-01-01'\nGROUP BY user_id\nORDER BY total_revenue DESC;",
    "rubric": [
      "Use an inclusive start and exclusive end date.",
      "Group by user_id and sum revenue.",
      "Sort descending; explain NULL handling if relevant."
    ]
  },
  {
    "id": "py-1",
    "topic": "Python",
    "type": "coding",
    "difficulty": "Easy",
    "prompt": "Write a Python function returning the mean of non-None values in a list. Return None if there are no valid values.",
    "solution": "def mean_valid(values):\n    clean = [v for v in values if v is not None]\n    return sum(clean) / len(clean) if clean else None",
    "rubric": [
      "Filter None without dropping zero.",
      "Handle empty or all-missing lists.",
      "Do not mutate input."
    ]
  },
  {
    "id": "stats-1",
    "topic": "Statistics",
    "type": "choice",
    "difficulty": "Easy",
    "prompt": "A 95% frequentist confidence interval means that:",
    "options": [
      "The parameter has a 95% probability of lying in this observed interval.",
      "95% of future observations lie within it.",
      "Under repeated sampling, 95% of intervals constructed this way cover the true parameter.",
      "The null hypothesis has a 5% probability of being true."
    ],
    "answer": 2,
    "explanation": "Coverage is a property of the interval procedure under its assumptions, not a probability assigned to a fixed parameter after observing data."
  },
  {
    "id": "ab-1",
    "topic": "Experimentation",
    "type": "case",
    "difficulty": "Medium",
    "prompt": "An experiment increases click-through rate by 5% but decreases revenue by 3%. How would you decide whether to ship?",
    "solution": "Validate randomization, tracking and exposure; estimate uncertainty for primary and guardrail metrics; examine funnel and segment effects; assess practical value and tradeoffs against the predefined launch criteria.",
    "rubric": [
      "Check sample ratio mismatch and instrumentation.",
      "Quantify uncertainty and guardrail impact.",
      "Analyze downstream funnel and heterogeneous effects.",
      "Make a decision using pre-specified metrics, not selective significance."
    ]
  },
  {
    "id": "ab-2",
    "topic": "Experimentation",
    "type": "choice",
    "difficulty": "Medium",
    "prompt": "What is the main purpose of CUPED?",
    "options": [
      "Increase treatment effect by changing treatment assignment",
      "Reduce variance using pre-experiment covariates",
      "Correct selection bias in all observational studies",
      "Remove the need for randomization"
    ],
    "answer": 1,
    "explanation": "CUPED can reduce variance using predictive pre-treatment covariates without introducing post-treatment leakage."
  },
  {
    "id": "ml-1",
    "topic": "Machine Learning",
    "type": "choice",
    "difficulty": "Medium",
    "prompt": "A model predicts a rare positive class. Which metric is often informative when comparing ranking quality for the rare class?",
    "options": [
      "Accuracy alone",
      "Training loss alone",
      "Precision-recall AUC",
      "Number of features"
    ],
    "answer": 2,
    "explanation": "PR AUC emphasizes precision and recall for positives; compare against prevalence and evaluate at operational thresholds."
  },
  {
    "id": "product-1",
    "topic": "Product Analytics",
    "type": "case",
    "difficulty": "Medium",
    "prompt": "A marketplace reports a decline in weekly active buyers. Build an investigation plan.",
    "solution": "Validate definitions and tracking, decompose the metric by cohorts and funnel, investigate acquisition and retention, compare seasonality and external changes, then propose experiments and guardrails.",
    "rubric": [
      "Check metric definition and instrumentation.",
      "Decompose by cohort, funnel, and geography or channel.",
      "Separate correlation from causal claims.",
      "Propose actions and measurable success criteria."
    ]
  },
  {
    "id": "ts-1",
    "topic": "Time Series",
    "type": "choice",
    "difficulty": "Medium",
    "prompt": "What validation approach is generally appropriate for forecasting?",
    "options": [
      "Randomly shuffle all dates",
      "Train on future data and test on past data",
      "Rolling or expanding temporal splits",
      "Use the same observations for training and testing"
    ],
    "answer": 2,
    "explanation": "Temporal validation preserves the information available at forecast time and reduces leakage."
  },
  {
    "id": "ai-1",
    "topic": "AI Systems",
    "type": "case",
    "difficulty": "Hard",
    "prompt": "Design an evaluation framework for a customer-support RAG assistant.",
    "solution": "Use representative golden tasks, assess retrieval and answer grounding, task success, abstention, safety, cost and latency; establish human review and regression tests.",
    "rubric": [
      "Define a representative evaluation dataset.",
      "Separate retrieval quality and answer quality.",
      "Measure latency, cost, and safety.",
      "Use regression tests and monitor production drift."
    ]
  }
];
