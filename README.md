# Ticket triage for n8n

A manual workflow for a fictional support queue. It creates ten example tickets, validates fields, checks duplicate IDs within the batch and assigns priority. Human review or an age of at least 30 minutes makes a valid ticket high priority. These thresholds are illustrative.

## Run locally
From this folder, run `node test.js` with Node.js 18+. No dependencies required. The test executes the embedded Code nodes against a simulated n8n input and compares their output with [expected.json](expected.json). The fixture yields four routed tickets, two duplicates and four invalid inputs.

## Try in n8n
Import workflow.json into a new workflow, inspect both Code nodes, execute manually and compare the last node output with expected.json. No credentials are needed. The workflow has no network or notification nodes. Node.js checks passed. Import and execution inside n8n remain unverified.

## Scope
Input fields are id, intent and ageMinutes. Intent names match the companion support router. The sample uses fixed input and has no live connection to that project. Deduplication resets each run. For repeated deliveries a durable key store would be needed.

ChatGPT generated this portfolio exercise from the owner's interest in support automation. It is independent of any employer system. If editing rules, update both triage.js and the final Code node in workflow.json. The test checks that they match.
