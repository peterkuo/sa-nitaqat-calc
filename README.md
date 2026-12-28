# Saudi Nitaqat Estimator

An offline-first Saudi MHRSD / Qiwa Nitaqat Saudization percentage calculator and compliance band estimator (`Red`, `Low Green`, `Mid Green`, `High Green`, `Platinum`). Built for Saudi private-sector HR managers and business owners with bilingual English and Arabic (`RTL`) support.

## Key features

- **MHRSD wage-credit rules (`2025–2026` & `2027+` preview)**: Automatically weights Saudi nationals earning `≥ SAR 4,000/mo` as `1.0×`, `SAR 3,000–3,999/mo` as `0.5×`, and `< SAR 3,000/mo` as `0×` in the numerator while still counting toward total headcount. Includes a toggle to preview Ministerial Decision `88444` (`SAR 5,000 / 4,000` thresholds effective April 25, 2027).
- **Special credits**: Optional collapsible inputs for Saudi employees with disabilities (`4.0×` capped at 10% of total workforce) and part-time / student Saudi workers (`0.5×`).
- **Sector presets & custom Qiwa cutoffs**: Estimates band thresholds across major Saudi sectors (`Retail & Wholesale`, `Construction`, `IT & Telecom`, `Hospitality`, `Manufacturing`, `Healthcare`, `Professional Services`) or accepts exact custom Qiwa cutoffs (`%`).
- **Actionable next steps**: Computes exact full-credit hires needed, existing-employee wage-upgrade paths (without inflating total headcount), and safe expatriate hiring headroom.
- **Quick salary credit checker & A4 print**: Check any individual monthly GOSI wage (`SAR`) in integer halalas and print a clean A4 compliance summary.
- **100% local & offline**: Zero server uploads, zero external CDNs, and standalone offline HTML download (`Ctrl+S` / `⌘S`).

## Public directory & privacy

More tools by TaiOne are listed at [TaiOne Web Apps](https://peterkuo.github.io/webApps/). All workforce counts and wage calculations stay strictly in your browser (`localStorage`).

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page views only under `/sa-nitaqat-calc/` without URL parameters, fragments, or user data. Local previews and downloaded offline copies skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
