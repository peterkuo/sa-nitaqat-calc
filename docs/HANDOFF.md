# sa-nitaqat-calc 接手紀錄

## 專案定位與地區分類

- **Slug / 顯示名稱**：`sa-nitaqat-calc` / Saudi Nitaqat Estimator（沙烏地 Nitaqat 沙化率估算）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="SA"`（Saudi Arabia）
- **版本狀態**：**`v001 · Beta`**（`version.js`：`const RELEASE = 'v001';`，頁首 `v001 · Beta by TaiOne`）
- **語系範圍**：Beta 期依 R127 採用雙語 **`[ar, en]`**（首選非 `ar`/`en` 回退 `en`，`#language` 收折於「？」彈窗頂端，轉正式版前補齊 18 語 UI）
- **發布狀態**：已完成乾淨本機 `git commit`，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 R162 / R181）

## 法規常數（`LAW_META`）

- `region`: `'SA'`
- `taxYear`: `'2025-2026'`
- `effectiveFrom`: `'2025-01-01'`
- `reviewDue`: `'2027-04-25'`（MHRSD Ministerial Decision 88444 調升全額門檻至 SAR 5,000 生效日；跨過該日期由 `Date.UTC()` 自動觸發 `#lawReviewBanner` 低調黃條並維持開放試算）
- `authority`: `'Ministry of Human Resources and Social Development (MHRSD) / Qiwa'`
- `officialUrl`: `'https://www.hrsd.gov.sa/'`

## 硬防線與獨立唯讀「評審團 2.1」實機驗收結果

- `node tools/icons.mjs`：已生成客製化沙烏地翡翠綠三階梯條圖示（180 / 192 / 512 PNG）。
- `node tools/prepare-preview.mjs`：已編版 `v001` 並重建 `offline.html`。
- `node --test tools/verify.mjs`：**22 / 22 全數通過**（含 `LAW_META`、`Date.UTC` `reviewDue` 邊界、整數 halalas 薪資分級、五級距分類、10% 身心障礙上限、18 語 `directory-names.json`、`offline.html` 白名單與 SW 一致性）。
- `node ../webapp-kit/tools/stability-lint.mjs sa-nitaqat-calc --strict`：**0 error / 0 warning**。
- `node ../webapp-kit/tools/stability-smoke.mjs sa-nitaqat-calc`：**8 / 8 關全綠**（含雙端視口、無橫向溢位、無垂直重疊、無遮擋、斷網與連點）。
- **雙端截圖實測**（無頭 Edge，EN LTR ＋ AR RTL）：
  - 桌機 `1280×800`（EN / AR）：`headerHeight = 44px`、`shRatio = 1.13`、`rightColScrolls = false`、`overflowX = false`。
  - 手機 `390×844`（EN / AR）：`headerHeight = 44px`（≤ 56px）、首屏 Workforce `shRatio = 1.00`（`#mobileStatusBar` 完整落於首屏內）、Result `shRatio = 1.20`、`overflowX = false`。
- **獨立唯讀「評審團 2.1」成績**：
  - 第 1 輪：87 / 100（指出手機 `#mobileStatusBar` 溢底、桌機 `.right-col` 內部捲軸切半行免責、AR RTL 數值 BiDi 與 2027+ 年份連動）。
  - 第 2 輪複驗：**93 / 100**（**零 P0、零 P1**；R105 / R110 / R099 / R127 / R053 / R130 / R203 全數 Pass）。

## 18 語系一句話自然簡介草稿（R040，供公開清單上架使用）

- **en**: Estimate Saudi MHRSD Nitaqat Saudization %, wage credit tiers (SAR 4,000 / 3,000), and Red-to-Platinum bands offline.
- **zh-TW**: 離線試算沙烏地阿拉伯 Nitaqat 沙化率、SAR 4,000／3,000 薪資權重與紅至白金五級距合規行動方案。
- **zh-CN**: 离线估算沙特阿拉伯 Nitaqat 沙化率、SAR 4,000／3,000 薪资权重及红至白金五级合规方案。
- **ja**: サウジアラビアの Nitaqat 現地化率（SAR 4,000／3,000 賃金基準）と5段階の適合バンドをオフライン試算。
- **ko**: 사우디 MHRSD Nitaqat 자국민 고용률(SAR 4,000/3,000 급여 기준)과 5단계 등급을 오프라인으로 계산합니다.
- **es**: Calcula el % de saudización Nitaqat (regla salarial SAR 4,000 / 3,000) y las bandas de cumplimiento de Arabia Saudita sin conexión.
- **pt**: Estime a taxa de saudização Nitaqat da Arábia Saudita (regra de SAR 4.000 / 3.000) e as faixas de conformidade offline.
- **fr**: Estimez hors ligne le taux de saoudisation Nitaqat en Arabie saoudite (seuil 4 000 / 3 000 SAR) et votre zone de conformité.
- **de**: Berechnet offline die saudische Nitaqat-Quote (4.000-/3.000-SAR-Gehaltsregel) samt Rot-bis-Platin-Einstufung.
- **it**: Calcola offline la quota di saudizzazione Nitaqat in Arabia Saudita (regola 4.000 / 3.000 SAR) e le fasce di conformità.
- **ru**: Офлайн-расчёт квоты саудизации Nitaqat (пороги 4 000 и 3 000 SAR) и оценка уровней от красного до платинового.
- **tr**: Suudi Arabistan Nitaqat yerlileştirme oranını (4.000 / 3.000 SAR maaş kuralı) ve uyum bandını çevrimdışı hesaplayın.
- **ar**: احسب نسبة التوطين في نطاقات السعودية (قاعدة أجر 4,000 و3,000 ريال) وقدّر النطاق من الأحمر إلى البلاتيني دون اتصال.
- **hi**: सऊदी अरब Nitaqat स्थानीयकरण प्रतिशत (SAR 4,000 / 3,000 वेतन नियम) और रेड से प्लैटिनम बैंड का ऑफ़लाइन आकलन करें।
- **bn**: সৌদি আরবের Nitaqat স্থানীয়করণ হার (SAR 4,000 / 3,000 বেতন নিয়ম) এবং রেড থেকে প্ল্যাটিনাম ব্যান্ড অফলাইনে হিসাব করুন।
- **id**: Hitung persentase Saudisasi Nitaqat Arab Saudi (aturan gaji SAR 4.000 / 3.000) dan estimasi pita kepatuhan secara luring.
- **vi**: Tính tỷ lệ bản địa hóa Nitaqat Ả Rập Xê Út (mức lương 4.000 / 3.000 SAR) và ước lượng hạng tuân thủ ngoại tuyến.
- **th**: คำนวณสัดส่วน Nitaqat ของซาอุดีอาระเบีย (เกณฑ์ค่าจ้าง 4,000 / 3,000 SAR) และประเมินระดับสีแบบออฟไลน์

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T03:00:44.160Z
- **GitHub 儲存庫**：https://github.com/peterkuo/sa-nitaqat-calc（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/sa-nitaqat-calc/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs sa-nitaqat-calc --sync --queue` 投遞至 `webApps` 待合批收錄。

## v002

人數欄共用整數驗證。空白、負數、小數與超界值保留原字串並停算，不改成其他人數。修正後再計算級距。
