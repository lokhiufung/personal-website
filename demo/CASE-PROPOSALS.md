# Additional customer-problem cases

These are proposals from three separate `gpt-6-luna` customer-perspective agents, not published case studies or claims of completed client work. `gpt-6.1-luna` was not available in this session. The demo implements only the three cases requested by Fisher.

## Trust the data before trusting the backtest

**Customer:** Independent systematic trader.

**Problem:** Missing bars, duplicate records, and inconsistent time zones make it hard to tell a promising strategy from a data defect.

**Desired outcome:** A documented data-quality review and repeatable checks that make research inputs easier to trust.

**Requirements to establish:**
- Which instruments, sources, and intervals need checking for missing or duplicated records?
- How should timestamps, time zones, and session boundaries agree across sources?
- How can changes to cleaned data be traced to changes in existing research results?

**Illustration:** Raw and validated price series side by side, with gaps, duplicates, and session boundaries highlighted.

**Evidence to gather before publishing:** A real dataset example, documented defects, and the validation output. Existing Trading Data project: https://github.com/lokhiufung/trading-data

## Find where your backtest and live trading diverge

**Customer:** Quantitative researcher moving a strategy into live trading.

**Problem:** The same strategy behaves differently in research and live runs. Data timing, indicator initialization, or configuration changes may explain the mismatch, but the cause is hard to isolate.

**Desired outcome:** A reproducible comparison that identifies the first meaningful divergence before the researcher changes the strategy.

**Requirements to establish:**
- Can research data and live inputs be compared for a specific run?
- Which code versions, parameters, and configuration changes need recording?
- What signal and order logs exist to trace expected versus observed behavior?

**Illustration:** Parallel backtest and live timelines, aligned until the first differing signal.

**Evidence to gather before publishing:** A reproducible mismatch and an explained root cause. Keep this distinct from claims about returns or strategy profitability.

## Know what happened when positions don’t agree

**Customer:** Risk and operations lead at a small trading fund.

**Problem:** Broker records and internal positions disagree, leaving the team unsure of exposure and the next action during an incident.

**Desired outcome:** A scoped reconciliation workflow that surfaces discrepancies, relevant evidence, and decisions requiring a person’s approval.

**Requirements to establish:**
- Which broker, execution, and internal records must be reconciled?
- Which actions may run automatically, and which need human sign-off?
- Which alerts, evidence, and escalation path does the team need?

**Illustration:** Broker and internal position records converging into a discrepancy review, exposure summary, and human decision point.

**Evidence to gather before publishing:** A sanitized reconciliation example and incident workflow showing how the discrepancy was resolved.
