# HealX Demo Repository

This repository intentionally contains a failing test.

Expected CI failure:
- add(2, 3) returns -1 instead of 5

Intended HealX flow:
1. CI fails
2. Webhook triggers HealX
3. HealX analyzes logs
4. Repair agent fixes src/math.ts
5. HealX pushes repair branch
6. CI reruns successfully
7. HealX opens PR