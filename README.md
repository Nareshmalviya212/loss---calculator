# Recognized Loss Calculator

## Overview

This project is an HTML-based calculator designed to compute recognized losses for client transaction data provided in settlement cases (Twitter and Kraft Heinz).

The tool processes Excel transaction data and calculates losses using a structured and extensible approach.

---

## Features

- Upload Excel file with transaction data
- Automatic parsing of client trades
- FIFO (First-In-First-Out) based Buy/Sell matching
- Loss calculation per transaction (Sell rows)
- Aggregated total recognized loss output
- Reusable for similar datasets

---

## Approach & Logic

### 1. Data Processing

- Excel file is parsed using JavaScript
- Relevant fields:
  - Transaction Type (Purchase/Sale)
  - Price per share
  - Quantity (Purchases/Sales)
  - Trade Date

---

### 2. FIFO Matching

- Buy transactions are stored in a queue
- Sell transactions are matched against earlier buys
- Ensures realistic trade-level loss calculation

---

### 3. Loss Calculation

For each matched trade:

Total loss is computed by aggregating across all matched transactions.

---

## Assumptions

- FIFO methodology is used for trade matching
- Loss is calculated only when shares are sold
- Settlement-specific rules (e.g., inflation tables, caps, class period filters) were analyzed but simplified for this implementation
- The system is designed to allow integration of these rules for more precise calculations

---

## AI Usage

AI tools (ChatGPT) were used to:

- Understand and extract key concepts from settlement notices
- Design the loss calculation approach
- Implement FIFO-based logic
- Debug and refine the application
- Structure the project and documentation

---

## How to Run

1. Open the project folder
2. Run using a local server (recommended: VS Code Live Server)
3. Open `index.html`
4. Upload the Excel file
5. Click "Calculate"
6. View results in the table and total loss output

---

## Output

- Per-transaction loss (for Sell rows)
- Total recognized loss per dataset

---

## Notes

This implementation provides a structured and extensible foundation for recognized loss calculation.
Settlement-specific allocation rules can be incorporated to further align outputs with official estimates.
