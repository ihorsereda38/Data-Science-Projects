# 16. Interactive Dashboard & Data Storytelling — Business KPI Dashboard

**Tier:** Intermediate (16/50) | **Estimated time:** 8 hours | **Prerequisites:** [05. SQL](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md), [10. K-Means Clustering](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md)

## Objective
Build a multi-page, interactive, filterable dashboard that reports the key business metrics of an e-commerce operation (revenue, retention, top products, customer segments) to a non-technical audience — treating the dashboard itself, not a notebook, as the final deliverable.

## Why this matters
Notebooks are for you; dashboards are for everyone else. A huge share of a data scientist's real-world impact comes from building self-service tools that let stakeholders answer their own follow-up questions instead of filing another ad-hoc request. This project forces you to think about audience, interactivity, performance, and visual design — skills a static analysis never tests.

## The dataset
Reuse the Olist e-commerce dataset from [Project 05](../05_sql-ecommerce-business-insights/05_sql-ecommerce-business-insights.md) or the Online Retail dataset from [Project 03](../03_data-cleaning-messy-retail-sales/03_data-cleaning-messy-retail-sales.md); by now you should have a cleaned, multi-table dataset ready to be aggregated live inside a dashboard app.

## Suggested tools
`Plotly Dash` or `Streamlit` (pick one), `pandas`, `plotly.express`, optionally a lightweight local database (SQLite) as the dashboard's backing store.

## Milestones
1. **Define the audience and KPIs**: write a one-paragraph brief on who will use this dashboard (e.g., "VP of Sales, weekly review") and the 5–7 KPIs they actually need, resisting the urge to show everything you know how to compute.
2. **Information architecture**: sketch (on paper or in a simple wireframe tool) the dashboard's layout before writing app code — what's on page 1 (overview) vs. drill-down pages.
3. **Build the overview page**: implement top-line KPI cards (total revenue, order count, average order value, active customers) with period-over-period comparison indicators.
4. **Add interactive filters**: implement at least one global filter (e.g., date range) and one segment filter (e.g., product category or customer segment) that dynamically update all charts on the page.
5. **Build a drill-down page**: add a second page/tab with more granular views — e.g., a customer segmentation view (reusing your [Project 10](../10_kmeans-clustering-customer-segmentation/10_kmeans-clustering-customer-segmentation.md) clusters) or a product-category deep dive.
6. **Performance pass**: profile callback/rerun latency, and apply at least one optimization (caching, pre-aggregation, or reducing recomputation) so the dashboard feels responsive, not laggy.
7. **Visual and UX polish**: apply consistent color usage, sensible chart types per KPI (don't use a pie chart for 12 categories), clear titles, and a coherent layout grid.
8. **User test and iterate**: have someone unfamiliar with the project use the dashboard for 5 minutes, note where they got confused or asked a question the dashboard couldn't answer, and make at least one concrete fix based on that feedback.

## Deliverables
- A running, locally-hosted multi-page dashboard application.
- A one-page written brief defining the target audience and chosen KPIs.
- A short "design decisions" note explaining your chart-type and layout choices.
- Notes from a real user test session and the change(s) you made in response.

## Skills & concepts covered
- Dashboard/app frameworks (Dash or Streamlit) and reactive callback models
- KPI selection and audience-driven design (saying no to metrics that don't serve the audience)
- Interactive filtering and cross-chart state management
- Performance optimization for interactive apps (caching, pre-aggregation)
- Visual design principles for dashboards (chart-type selection, color, layout)
- Lightweight usability testing and iteration

## Time budget
- Audience/KPI definition and wireframing: 1 hr
- Overview page build: 2 hr
- Filters and drill-down page: 2 hr
- Performance optimization: 1 hr
- Visual polish: 1 hr
- User testing and iteration: 1 hr

## Evaluation checklist
- [ ] The dashboard has a documented target audience and a deliberately limited KPI set
- [ ] At least one global filter dynamically updates multiple charts
- [ ] A drill-down page provides more granular analysis beyond the overview
- [ ] At least one concrete performance optimization is implemented and its effect measured
- [ ] Chart types are appropriate to the data being shown (no misleading or cluttered visualizations)
- [ ] Real user-test feedback led to at least one documented change

## Common pitfalls
- Building a "kitchen sink" dashboard that shows every metric you can compute instead of the few the audience actually needs.
- Recomputing expensive aggregations on every callback instead of caching or pre-aggregating, making the app feel sluggish.
- Using inconsistent color schemes across charts (e.g., the same category getting a different color on different pages), which quietly erodes trust in the dashboard.
- Skipping the user test — many usability problems are invisible to the person who built the tool.

## Stretch goals
- Add a scheduled/auto-refresh mechanism (conceptually — describe how the data would refresh) so the dashboard could serve real-time-ish data in production.
- Add role-based views (e.g., a simplified executive view vs. a detailed analyst view) toggled by a dropdown.
- Deploy the dashboard to a free hosting tier (e.g., Streamlit Community Cloud) so it's accessible via a public URL.

## Further reading / concepts to research
- Edward Tufte's principles of data-ink ratio and chart clarity
- The difference between exploratory visualization (for you) and explanatory visualization (for an audience)
- Reactive/callback-based UI architecture, as used in Dash, Streamlit, and modern frontend frameworks
