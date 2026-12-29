# Bytewatch · Night Shift

[Play Bytewatch](https://zen-z3n.github.io/Bytewatch/)

Kolkata is on your watch for the night. Inspect the evidence behind five cyber alerts and protect at least four districts. A convincing story can hide a scam, and a suspicious event can have an ordinary explanation.

## How to play

Open the game in a modern mobile or desktop browser with JavaScript. Choose English or Hinglish and a difficulty. No account, installation or payment is required.

| Difficulty | Clues per case | Practice |
| --- | --- | --- |
| Beginner | 1 | UPI scams, phishing, OTPs and app permissions |
| Intermediate | 2 | Suspicious mailbox rules, VPN context, ransomware and AI permissions |
| Advanced | 3 | Cloud audit trails, build integrity, payment approvals and AI agent decisions |

Tap or click evidence and choose a response. Use **1–6** for evidence, **A–C** for responses and **Enter** to confirm. Tap a selected record again to remove it. On a full selection, a new clue replaces the earliest pin.

The exact evidence earns 40 points. A correct response earns 60. Both are needed to protect a district. Each hint costs up to 10 points. One optional recovery case can bring a district back online. The higher score for that district counts. Maximum score is 500.

## Case rotation

Each difficulty contains **10,810 playable cases**. The original 30 authored cases are joined by 32,400 rule-generated variants across all three levels. Fifteen scenario families cover payments, phishing, file sharing, sign-ins, app consent, AI agents, leaked secrets, transfers, usage limits, time windows, independent approvals, software versions, verification prompts, record access and backup recovery.

Each level has 15 simulated organizations, 15 scenario families, four tasks per family, four possible observations and three possible outcome states. The resulting 10,800 combinations plus 10 authored cases make up that level. The simulation calculates a response from the evidence. A new ID, a translation or a different answer order never counts as a new case.

Beginner asks for the missing piece of evidence. Intermediate asks you to match two records. Advanced mixes parallel event trails. Follow the requested R identifier through T and S to find its outcome.

The **Seen** counter tracks unique cases opened per difficulty, including recovery cases. Opening a case consumes it, even if you leave early. New draws favor topics you have not seen recently. A case can return once the full deck has been drawn. The history is shared by English and Hinglish on this browser, and stored separately for each difficulty. Clearing site data, changing browsers or ending private browsing can reset it. If storage is blocked, the list lasts for the current page session.

Review the explanation after each decision or expand the cases in the final review.

### Test the case generator

Run `node tests/cases.cjs --draw` from the repository root with Node.js 20 or later. This checks all difficulty levels, both languages, evidence and response rules, full rotations, recovery draws, reloads, deck rollover and a browser without storage.

## Running locally

Keep the files together and open `index.html` in your browser. The game uses plain HTML, CSS, JavaScript, inline SVG and Web Audio. The app has no backend, analytics or input fields for personal information. It keeps preferences, case rotation and best scores in local browser storage when available.

## Credits and reading

Created by ZEN-Z3n with ChatGPT. The Kolkata skyline was generated for this game. The pixel lettering, icons, district silhouettes, cases and synthesized sound effects were created for Bytewatch.

These public resources provide background on the defensive concepts. The scenarios are simulations for practice.

- [Reserve Bank of India’s digital banking precautions](https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=53185)
- [Microsoft’s phishing investigation playbook](https://learn.microsoft.com/en-us/security/operations/incident-response-playbook-phishing)
- [CISA’s ransomware guide](https://www.cisa.gov/stopransomware/ransomware-guide)
- [OWASP on excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)
- [OWASP on object-level authorization](https://api-security.owasp.org/editions/2019/en/0xa1-broken-object-level-authorization/)
