# DS Interview Platform

A community-driven platform for data science interview preparation, coding practice, case studies, and AI-powered mock interviews.

**Status:** Planning and initial development. Features below are proposed, not yet implemented.

## Product scope

- Question bank: SQL, Python, statistics, probability, experimentation, causal inference, machine learning, product analytics, time series, and AI systems.
- Practice formats: multiple-choice questions with explanations, coding exercises with test cases, open-ended business cases, and structured interview simulations.
- AI interviewer: role-specific questions, adaptive follow-ups, rubric-based evaluation, and actionable feedback.
- Learning dashboard: topic mastery, practice history, bookmarks, and review of incorrect answers.
- Community: contribute original questions, explanations, and improvements through pull requests.

## Proposed architecture

Next.js and TypeScript frontend; Python and FastAPI backend; PostgreSQL; provider-independent AI evaluation; isolated, resource-limited coding execution. Never execute untrusted submissions in the main application process.

## Roadmap

1. Define question schema, scoring rubrics, and seed questions; establish frontend and API.
2. Build question browsing, filtering, multiple-choice practice, and progress tracking.
3. Add isolated SQL/Python execution and reproducible automated grading.
4. Implement case studies, AI-assisted evaluation, and mock interviews.
5. Expand community contributions, accessibility, security, and deployment.

## Contributing

Open issues for proposals and submit changes through pull requests. Intended governance: at least one independent authorized maintainer review before merging to main; authors cannot approve their own PRs. Branch protection and team setup are pending verification. Contribute only questions and materials you have rights to share; do not submit confidential employer interview content.

## License

To be determined. Public visibility alone does not grant an open-source license.

Maintained by [Astravenia](https://astravenia.com).
