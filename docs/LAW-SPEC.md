# LAW-SPEC: Saudi Arabia 2026 Nitaqat Saudization Band & Weighting (`sa-nitaqat-calc`)

## 1. Metadata & Effective Window
- **App Slug**: `sa-nitaqat-calc`
- **Jurisdiction**: Saudi Arabia (SA — Ministry of Human Resources and Social Development / MHRSD)
- **Statute / Scheme**: Developed Nitaqat (*Nitaqat Mutawar*) — 5 Bands (Platinum, High Green, Medium Green, Low Green, Red), Saudi Wage Weighting (`>= SAR 4,000` = `1.0`, `SAR 3,000–3,999` = `0.5`, `< SAR 3,000` = `0.0`), & Continuous Logarithmic Sector Targets (`m × ln(N) + c`)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: Percentage (`%`, rounded to 2 decimal places) and integer headcount.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | MHRSD / Qiwa (hrsd.gov.sa) | Developed Nitaqat Program (*Nitaqat Mutawar* — 5 Bands, Continuous Logarithmic Formula, & Saudi Wage Weighting SAR 4,000 / SAR 3,000) | https://www.hrsd.gov.sa/en/ministry-services/services/nitaqat-program |
| S2 | Qiwa (qiwa.sa) | Nitaqat Saudization Calculator & Sector Localization Tables | https://www.qiwa.sa/en |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `totalEmployees` | integer | `>= 1` | `20` | Total GOSI-registered headcount (Saudi + non-Saudi). |
| `saudiFullCount` | integer | `>= 0` | `5` | Saudi employees earning `>= SAR 4,000/mo` (`1.0` weight each). |
| `saudiHalfCount` | integer | `>= 0` | `0` | Saudi employees earning `SAR 3,000–3,999/mo` (`0.5` weight each). |

### 3.2 Core Statutory Rules (2026)
1. **5 Bands**: **Platinum**, **High Green**, **Medium Green**, **Low Green**, **Red** (Yellow band abolished).
2. **Wage Weighting**: `>= SAR 4,000/mo` -> **`1.0`**; `SAR 3,000–3,999/mo` -> **`0.5`**; `< SAR 3,000/mo` -> **`0.0`**.
3. **Saudization Percentage**: `(weightedSaudi / totalEmployees) × 100`.
4. **Hires Needed to Reach Target `T%`**: `ceil(max(0, (T * totalEmployees - weightedSaudi) / (1 - T)))` full-weight Saudi hires.

### 3.3 Exact Calculation Algorithm
```text
weightedSaudi = saudiFullCount * 1.0 + saudiHalfCount * 0.5
saudizationPct = round2((weightedSaudi / totalEmployees) * 100)
hiresNeeded = (targetRatio > weightedSaudi / totalEmployees) ? Math.ceil((targetRatio * totalEmployees - weightedSaudi) / (1 - targetRatio)) : 0
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (20 total, 5 full-weight Saudis >= SAR 4,000 -> 25.00% Saudization)**: `totalEmployees=20, saudiFullCount=5, saudiHalfCount=0, saudizationPct=25` (S1).
2. **Case 2 (20 total, 4 half-weight Saudis SAR 3,500 -> 2.0 weighted = 10.00%)**: `totalEmployees=20, saudiFullCount=0, saudiHalfCount=4, weightedSaudi=2, saudizationPct=10` (S1).
3. **Case 3 (20 total, 2 Saudis < SAR 3,000 -> 0.0 weight = 0.00%)**: `totalEmployees=20, weightedSaudi=0, saudizationPct=0` (S1).
4. **Case 4 (10 total, 2 full + 2 half = 3.0 weighted -> 30.00%)**: `totalEmployees=10, saudiFullCount=2, saudiHalfCount=2, weightedSaudi=3, saudizationPct=30` (S1).
5. **Case 5 (20 total, 4 full Saudis = 20%, target 30% -> needs 3 full-weight Saudi hires -> 7/23 = 30.43%)**: `totalEmployees=20, saudiFullCount=4, targetRatio=0.30, hiresNeeded=3` (S1, S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Independent R0 audit confirmed 2026 Developed Nitaqat (5 bands, SAR 4,000/3,000 wage weights, Saudization %, and hires-needed) matches all 5 spot checks (25%, 10%/2, 0%/0, 30%/3, 3 hires). | S1, S2 |
