'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "sa-nitaqat-calc",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "SA",
    "jurisdiction": "SA-National",
    "taxYear": "2025-2026",
    "effectiveFrom": "2025-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-04-25",
    "authority": "Ministry of Human Resources and Social Development (MHRSD) / Qiwa",
    "officialUrl": "https://www.hrsd.gov.sa/en/ministry-services/services/nitaqat-program",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Riyadh",
    "sources": [
      "MHRSD Developed Nitaqat Program (Nitaqat Mutawar) — 5 bands, SAR 4,000 / 3,000 wage weighting, logarithmic sector curves (https://www.hrsd.gov.sa/en/ministry-services/services/nitaqat-program)",
      "Qiwa Nitaqat Saudization Calculator & Sector Localization Tables (https://www.qiwa.sa/en)",
      "MHRSD Ministerial Decision 88444 (Apr 25, 2027 preview: SAR 5,000 full / SAR 4,000 half)"
    ],
    "exclusions": [
      "Does not query live Qiwa ISIC4 sub-activity coefficients or profession-specific localization quotas",
      "Estimate only — not formal legal, HR, or tax advice"
    ],
    "assumptions": [
      "Monthly GOSI basic + housing wage represented in integer halalas (1 SAR = 100 halalas)",
      "Weighted Saudis represented in integer tenths (1.0x = 10, 0.5x = 5, 4.0x = 40)"
    ]
  },
  "ruleSets": [
    {
      "id": "sa-nitaqat-2025-2026",
      "from": "2025-01-01",
      "toExclusive": "2027-04-25",
      "paramsRef": "sa2025_2026"
    }
  ],
  "format": {
    "currency": "SAR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "saudiFull",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "14",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "saudiHalf",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "4",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "saudiZero",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "1",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "expats",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "35",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "saudiDisabled",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "saudiPartTime",
      "type": "integer",
      "min": "0",
      "max": "999999",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "sectorId",
      "type": "enum",
      "options": [
        "retail",
        "construction",
        "it",
        "hospitality",
        "manufacturing",
        "healthcare",
        "professional",
        "custom"
      ],
      "default": "retail",
      "privacy": "private",
      "required": true
    },
    {
      "id": "regimeId",
      "type": "enum",
      "options": [
        "current",
        "phase2027"
      ],
      "default": "current",
      "privacy": "private",
      "required": true
    },
    {
      "id": "customLowGreenBps",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "2000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "customMidGreenBps",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "2500",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "customHighGreenBps",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "3000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "customPlatinumBps",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "3800",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "wageCheckHalalas",
      "type": "money",
      "min": "0",
      "max": "99999999900",
      "default": "3500.00",
      "allowGrouping": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "targetRatioBps",
      "type": "integer",
      "min": "0",
      "max": "10000",
      "default": "3000",
      "allowGrouping": false,
      "privacy": "private",
      "required": false,
      "emptyValue": "3000"
    }
  ],
  "presets": [
    {
      "id": "riyadh-retail-sample",
      "kind": "synthetic",
      "values": {
        "saudiFull": "14",
        "saudiHalf": "4",
        "saudiZero": "1",
        "expats": "35",
        "saudiDisabled": "0",
        "saudiPartTime": "0",
        "sectorId": "retail",
        "regimeId": "current",
        "customLowGreenBps": "2000",
        "customMidGreenBps": "2500",
        "customHighGreenBps": "3000",
        "customPlatinumBps": "3800",
        "wageCheckHalalas": "3500.00",
        "targetRatioBps": "3000"
      }
    }
  ],
  "params": {
    "sa2025_2026": {
      "currentFullMinHalalas": "400000",
      "currentHalfMinHalalas": "300000",
      "phase2027FullMinHalalas": "500000",
      "phase2027HalfMinHalalas": "400000",
      "sectorOffsets": {
        "retail": {
          "cLowBps": "900",
          "cMidBps": "1350",
          "cHighBps": "1900",
          "cPlatBps": "2600",
          "floorLowBps": "1200",
          "floorMidBps": "1600",
          "floorHighBps": "2200",
          "floorPlatBps": "2800"
        },
        "construction": {
          "cLowBps": "200",
          "cMidBps": "550",
          "cHighBps": "1000",
          "cPlatBps": "1600",
          "floorLowBps": "500",
          "floorMidBps": "800",
          "floorHighBps": "1300",
          "floorPlatBps": "1900"
        },
        "it": {
          "cLowBps": "1050",
          "cMidBps": "1500",
          "cHighBps": "2100",
          "cPlatBps": "2800",
          "floorLowBps": "1500",
          "floorMidBps": "2000",
          "floorHighBps": "2600",
          "floorPlatBps": "3300"
        },
        "hospitality": {
          "cLowBps": "650",
          "cMidBps": "1100",
          "cHighBps": "1650",
          "cPlatBps": "2300",
          "floorLowBps": "1000",
          "floorMidBps": "1400",
          "floorHighBps": "2000",
          "floorPlatBps": "2600"
        },
        "manufacturing": {
          "cLowBps": "500",
          "cMidBps": "950",
          "cHighBps": "1500",
          "cPlatBps": "2150",
          "floorLowBps": "800",
          "floorMidBps": "1200",
          "floorHighBps": "1800",
          "floorPlatBps": "2400"
        },
        "healthcare": {
          "cLowBps": "950",
          "cMidBps": "1400",
          "cHighBps": "2000",
          "cPlatBps": "2700",
          "floorLowBps": "1200",
          "floorMidBps": "1700",
          "floorHighBps": "2300",
          "floorPlatBps": "3000"
        },
        "professional": {
          "cLowBps": "1200",
          "cMidBps": "1650",
          "cHighBps": "2250",
          "cPlatBps": "3000",
          "floorLowBps": "1500",
          "floorMidBps": "2000",
          "floorHighBps": "2600",
          "floorPlatBps": "3400"
        },
        "custom": {
          "cLowBps": "2000",
          "cMidBps": "2500",
          "cHighBps": "3000",
          "cPlatBps": "3800",
          "floorLowBps": "2000",
          "floorMidBps": "2500",
          "floorHighBps": "3000",
          "floorPlatBps": "3800"
        }
      },
      "baseCurves": {
        "retail": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "250"
          },
          {
            "min": "3",
            "max": "3",
            "value": "400"
          },
          {
            "min": "4",
            "max": "4",
            "value": "500"
          },
          {
            "min": "5",
            "max": "5",
            "value": "580"
          },
          {
            "min": "6",
            "max": "6",
            "value": "650"
          },
          {
            "min": "7",
            "max": "7",
            "value": "700"
          },
          {
            "min": "8",
            "max": "8",
            "value": "750"
          },
          {
            "min": "9",
            "max": "9",
            "value": "790"
          },
          {
            "min": "10",
            "max": "10",
            "value": "830"
          },
          {
            "min": "11",
            "max": "11",
            "value": "860"
          },
          {
            "min": "12",
            "max": "12",
            "value": "890"
          },
          {
            "min": "13",
            "max": "13",
            "value": "920"
          },
          {
            "min": "14",
            "max": "14",
            "value": "950"
          },
          {
            "min": "15",
            "max": "15",
            "value": "970"
          },
          {
            "min": "16",
            "max": "16",
            "value": "1000"
          },
          {
            "min": "17",
            "max": "17",
            "value": "1020"
          },
          {
            "min": "18",
            "max": "18",
            "value": "1040"
          },
          {
            "min": "19",
            "max": "19",
            "value": "1060"
          },
          {
            "min": "20",
            "max": "20",
            "value": "1080"
          },
          {
            "min": "21",
            "max": "21",
            "value": "1100"
          },
          {
            "min": "22",
            "max": "22",
            "value": "1110"
          },
          {
            "min": "23",
            "max": "23",
            "value": "1130"
          },
          {
            "min": "24",
            "max": "24",
            "value": "1140"
          },
          {
            "min": "25",
            "max": "25",
            "value": "1160"
          },
          {
            "min": "26",
            "max": "26",
            "value": "1170"
          },
          {
            "min": "27",
            "max": "27",
            "value": "1190"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1200"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1210"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1220"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1240"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1250"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1260"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1270"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1280"
          },
          {
            "min": "36",
            "max": "36",
            "value": "1290"
          },
          {
            "min": "37",
            "max": "37",
            "value": "1300"
          },
          {
            "min": "38",
            "max": "38",
            "value": "1310"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1320"
          },
          {
            "min": "40",
            "max": "40",
            "value": "1330"
          },
          {
            "min": "41",
            "max": "41",
            "value": "1340"
          },
          {
            "min": "42",
            "max": "43",
            "value": "1350"
          },
          {
            "min": "44",
            "max": "44",
            "value": "1360"
          },
          {
            "min": "45",
            "max": "45",
            "value": "1370"
          },
          {
            "min": "46",
            "max": "46",
            "value": "1380"
          },
          {
            "min": "47",
            "max": "48",
            "value": "1390"
          },
          {
            "min": "49",
            "max": "49",
            "value": "1400"
          },
          {
            "min": "50",
            "max": "50",
            "value": "1410"
          },
          {
            "min": "51",
            "max": "52",
            "value": "1420"
          },
          {
            "min": "53",
            "max": "53",
            "value": "1430"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1440"
          },
          {
            "min": "56",
            "max": "56",
            "value": "1450"
          },
          {
            "min": "57",
            "max": "58",
            "value": "1460"
          },
          {
            "min": "59",
            "max": "60",
            "value": "1470"
          },
          {
            "min": "61",
            "max": "61",
            "value": "1480"
          },
          {
            "min": "62",
            "max": "63",
            "value": "1490"
          },
          {
            "min": "64",
            "max": "65",
            "value": "1500"
          },
          {
            "min": "66",
            "max": "67",
            "value": "1510"
          },
          {
            "min": "68",
            "max": "69",
            "value": "1520"
          },
          {
            "min": "70",
            "max": "71",
            "value": "1530"
          },
          {
            "min": "72",
            "max": "73",
            "value": "1540"
          },
          {
            "min": "74",
            "max": "75",
            "value": "1550"
          },
          {
            "min": "76",
            "max": "77",
            "value": "1560"
          },
          {
            "min": "78",
            "max": "79",
            "value": "1570"
          },
          {
            "min": "80",
            "max": "81",
            "value": "1580"
          },
          {
            "min": "82",
            "max": "83",
            "value": "1590"
          },
          {
            "min": "84",
            "max": "86",
            "value": "1600"
          },
          {
            "min": "87",
            "max": "88",
            "value": "1610"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1620"
          },
          {
            "min": "92",
            "max": "93",
            "value": "1630"
          },
          {
            "min": "94",
            "max": "96",
            "value": "1640"
          },
          {
            "min": "97",
            "max": "99",
            "value": "1650"
          },
          {
            "min": "100",
            "max": "102",
            "value": "1660"
          },
          {
            "min": "103",
            "max": "104",
            "value": "1670"
          },
          {
            "min": "105",
            "max": "107",
            "value": "1680"
          },
          {
            "min": "108",
            "max": "110",
            "value": "1690"
          },
          {
            "min": "111",
            "max": "113",
            "value": "1700"
          },
          {
            "min": "114",
            "max": "117",
            "value": "1710"
          },
          {
            "min": "118",
            "max": "120",
            "value": "1720"
          },
          {
            "min": "121",
            "max": "123",
            "value": "1730"
          },
          {
            "min": "124",
            "max": "127",
            "value": "1740"
          },
          {
            "min": "128",
            "max": "130",
            "value": "1750"
          },
          {
            "min": "131",
            "max": "134",
            "value": "1760"
          },
          {
            "min": "135",
            "max": "138",
            "value": "1770"
          },
          {
            "min": "139",
            "max": "142",
            "value": "1780"
          },
          {
            "min": "143",
            "max": "146",
            "value": "1790"
          },
          {
            "min": "147",
            "max": "150",
            "value": "1800"
          },
          {
            "min": "151",
            "max": "154",
            "value": "1810"
          },
          {
            "min": "155",
            "max": "159",
            "value": "1820"
          },
          {
            "min": "160",
            "max": "163",
            "value": "1830"
          },
          {
            "min": "164",
            "max": "168",
            "value": "1840"
          },
          {
            "min": "169",
            "max": "172",
            "value": "1850"
          },
          {
            "min": "173",
            "max": "177",
            "value": "1860"
          },
          {
            "min": "178",
            "max": "182",
            "value": "1870"
          },
          {
            "min": "183",
            "max": "187",
            "value": "1880"
          },
          {
            "min": "188",
            "max": "193",
            "value": "1890"
          },
          {
            "min": "194",
            "max": "198",
            "value": "1900"
          },
          {
            "min": "199",
            "max": "204",
            "value": "1910"
          },
          {
            "min": "205",
            "max": "210",
            "value": "1920"
          },
          {
            "min": "211",
            "max": "215",
            "value": "1930"
          },
          {
            "min": "216",
            "max": "222",
            "value": "1940"
          },
          {
            "min": "223",
            "max": "228",
            "value": "1950"
          },
          {
            "min": "229",
            "max": "234",
            "value": "1960"
          },
          {
            "min": "235",
            "max": "241",
            "value": "1970"
          },
          {
            "min": "242",
            "max": "248",
            "value": "1980"
          },
          {
            "min": "249",
            "max": "255",
            "value": "1990"
          },
          {
            "min": "256",
            "max": "262",
            "value": "2000"
          },
          {
            "min": "263",
            "max": "269",
            "value": "2010"
          },
          {
            "min": "270",
            "max": "277",
            "value": "2020"
          },
          {
            "min": "278",
            "max": "285",
            "value": "2030"
          },
          {
            "min": "286",
            "max": "293",
            "value": "2040"
          },
          {
            "min": "294",
            "max": "301",
            "value": "2050"
          },
          {
            "min": "302",
            "max": "309",
            "value": "2060"
          },
          {
            "min": "310",
            "max": "318",
            "value": "2070"
          },
          {
            "min": "319",
            "max": "327",
            "value": "2080"
          },
          {
            "min": "328",
            "max": "336",
            "value": "2090"
          },
          {
            "min": "337",
            "max": "346",
            "value": "2100"
          },
          {
            "min": "347",
            "max": "356",
            "value": "2110"
          },
          {
            "min": "357",
            "max": "366",
            "value": "2120"
          },
          {
            "min": "367",
            "max": "376",
            "value": "2130"
          },
          {
            "min": "377",
            "max": "386",
            "value": "2140"
          },
          {
            "min": "387",
            "max": "397",
            "value": "2150"
          },
          {
            "min": "398",
            "max": "409",
            "value": "2160"
          },
          {
            "min": "410",
            "max": "420",
            "value": "2170"
          },
          {
            "min": "421",
            "max": "432",
            "value": "2180"
          },
          {
            "min": "433",
            "max": "444",
            "value": "2190"
          },
          {
            "min": "445",
            "max": "457",
            "value": "2200"
          },
          {
            "min": "458",
            "max": "470",
            "value": "2210"
          },
          {
            "min": "471",
            "max": "483",
            "value": "2220"
          },
          {
            "min": "484",
            "max": "496",
            "value": "2230"
          },
          {
            "min": "497",
            "max": "510",
            "value": "2240"
          },
          {
            "min": "511",
            "max": "525",
            "value": "2250"
          },
          {
            "min": "526",
            "max": "540",
            "value": "2260"
          },
          {
            "min": "541",
            "max": "555",
            "value": "2270"
          },
          {
            "min": "556",
            "max": "570",
            "value": "2280"
          },
          {
            "min": "571",
            "max": "586",
            "value": "2290"
          },
          {
            "min": "587",
            "max": "603",
            "value": "2300"
          },
          {
            "min": "604",
            "max": "620",
            "value": "2310"
          },
          {
            "min": "621",
            "max": "637",
            "value": "2320"
          },
          {
            "min": "638",
            "max": "655",
            "value": "2330"
          },
          {
            "min": "656",
            "max": "674",
            "value": "2340"
          },
          {
            "min": "675",
            "max": "693",
            "value": "2350"
          },
          {
            "min": "694",
            "max": "712",
            "value": "2360"
          },
          {
            "min": "713",
            "max": "733",
            "value": "2370"
          },
          {
            "min": "734",
            "max": "753",
            "value": "2380"
          },
          {
            "min": "754",
            "max": "774",
            "value": "2390"
          },
          {
            "min": "775",
            "max": "796",
            "value": "2400"
          },
          {
            "min": "797",
            "max": "819",
            "value": "2410"
          },
          {
            "min": "820",
            "max": "842",
            "value": "2420"
          },
          {
            "min": "843",
            "max": "866",
            "value": "2430"
          },
          {
            "min": "867",
            "max": "890",
            "value": "2440"
          },
          {
            "min": "891",
            "max": "915",
            "value": "2450"
          },
          {
            "min": "916",
            "max": "941",
            "value": "2460"
          },
          {
            "min": "942",
            "max": "967",
            "value": "2470"
          },
          {
            "min": "968",
            "max": "995",
            "value": "2480"
          },
          {
            "min": "996",
            "max": "1023",
            "value": "2490"
          },
          {
            "min": "1024",
            "max": "1051",
            "value": "2500"
          },
          {
            "min": "1052",
            "max": "1081",
            "value": "2510"
          },
          {
            "min": "1082",
            "max": "1111",
            "value": "2520"
          },
          {
            "min": "1112",
            "max": "1143",
            "value": "2530"
          },
          {
            "min": "1144",
            "max": "1175",
            "value": "2540"
          },
          {
            "min": "1176",
            "max": "1208",
            "value": "2550"
          },
          {
            "min": "1209",
            "max": "1242",
            "value": "2560"
          },
          {
            "min": "1243",
            "max": "1277",
            "value": "2570"
          },
          {
            "min": "1278",
            "max": "1313",
            "value": "2580"
          },
          {
            "min": "1314",
            "max": "1350",
            "value": "2590"
          },
          {
            "min": "1351",
            "max": "1388",
            "value": "2600"
          },
          {
            "min": "1389",
            "max": "1427",
            "value": "2610"
          },
          {
            "min": "1428",
            "max": "1468",
            "value": "2620"
          },
          {
            "min": "1469",
            "max": "1509",
            "value": "2630"
          },
          {
            "min": "1510",
            "max": "1551",
            "value": "2640"
          },
          {
            "min": "1552",
            "max": "1595",
            "value": "2650"
          },
          {
            "min": "1596",
            "max": "1640",
            "value": "2660"
          },
          {
            "min": "1641",
            "max": "1686",
            "value": "2670"
          },
          {
            "min": "1687",
            "max": "1734",
            "value": "2680"
          },
          {
            "min": "1735",
            "max": "1783",
            "value": "2690"
          },
          {
            "min": "1784",
            "max": "1833",
            "value": "2700"
          },
          {
            "min": "1834",
            "max": "1884",
            "value": "2710"
          },
          {
            "min": "1885",
            "max": "1938",
            "value": "2720"
          },
          {
            "min": "1939",
            "max": "1992",
            "value": "2730"
          },
          {
            "min": "1993",
            "max": "2048",
            "value": "2740"
          },
          {
            "min": "2049",
            "max": "2106",
            "value": "2750"
          },
          {
            "min": "2107",
            "max": "2165",
            "value": "2760"
          },
          {
            "min": "2166",
            "max": "2226",
            "value": "2770"
          },
          {
            "min": "2227",
            "max": "2289",
            "value": "2780"
          },
          {
            "min": "2290",
            "max": "2354",
            "value": "2790"
          },
          {
            "min": "2355",
            "max": "2420",
            "value": "2800"
          },
          {
            "min": "2421",
            "max": "2488",
            "value": "2810"
          },
          {
            "min": "2489",
            "max": "2558",
            "value": "2820"
          },
          {
            "min": "2559",
            "max": "2630",
            "value": "2830"
          },
          {
            "min": "2631",
            "max": "2704",
            "value": "2840"
          },
          {
            "min": "2705",
            "max": "2780",
            "value": "2850"
          },
          {
            "min": "2781",
            "max": "2859",
            "value": "2860"
          },
          {
            "min": "2860",
            "max": "2939",
            "value": "2870"
          },
          {
            "min": "2940",
            "max": "3022",
            "value": "2880"
          },
          {
            "min": "3023",
            "max": "3107",
            "value": "2890"
          },
          {
            "min": "3108",
            "max": "3195",
            "value": "2900"
          },
          {
            "min": "3196",
            "max": "3285",
            "value": "2910"
          },
          {
            "min": "3286",
            "max": "3377",
            "value": "2920"
          },
          {
            "min": "3378",
            "max": "3473",
            "value": "2930"
          },
          {
            "min": "3474",
            "max": "3570",
            "value": "2940"
          },
          {
            "min": "3571",
            "max": "3671",
            "value": "2950"
          },
          {
            "min": "3672",
            "max": "3774",
            "value": "2960"
          },
          {
            "min": "3775",
            "max": "3881",
            "value": "2970"
          },
          {
            "min": "3882",
            "max": "3990",
            "value": "2980"
          },
          {
            "min": "3991",
            "max": "4102",
            "value": "2990"
          },
          {
            "min": "4103",
            "max": "4218",
            "value": "3000"
          },
          {
            "min": "4219",
            "max": "4337",
            "value": "3010"
          },
          {
            "min": "4338",
            "max": "4459",
            "value": "3020"
          },
          {
            "min": "4460",
            "max": "4585",
            "value": "3030"
          },
          {
            "min": "4586",
            "max": "4714",
            "value": "3040"
          },
          {
            "min": "4715",
            "max": "4846",
            "value": "3050"
          },
          {
            "min": "4847",
            "max": "4983",
            "value": "3060"
          },
          {
            "min": "4984",
            "max": "5123",
            "value": "3070"
          },
          {
            "min": "5124",
            "max": "5268",
            "value": "3080"
          },
          {
            "min": "5269",
            "max": "5416",
            "value": "3090"
          },
          {
            "min": "5417",
            "max": "5569",
            "value": "3100"
          },
          {
            "min": "5570",
            "max": "5726",
            "value": "3110"
          },
          {
            "min": "5727",
            "max": "5887",
            "value": "3120"
          },
          {
            "min": "5888",
            "max": "6053",
            "value": "3130"
          },
          {
            "min": "6054",
            "max": "6223",
            "value": "3140"
          },
          {
            "min": "6224",
            "max": "6398",
            "value": "3150"
          },
          {
            "min": "6399",
            "max": "6579",
            "value": "3160"
          },
          {
            "min": "6580",
            "max": "6764",
            "value": "3170"
          },
          {
            "min": "6765",
            "max": "6955",
            "value": "3180"
          },
          {
            "min": "6956",
            "max": "7150",
            "value": "3190"
          },
          {
            "min": "7151",
            "max": "7352",
            "value": "3200"
          },
          {
            "min": "7353",
            "max": "7559",
            "value": "3210"
          },
          {
            "min": "7560",
            "max": "7772",
            "value": "3220"
          },
          {
            "min": "7773",
            "max": "7991",
            "value": "3230"
          },
          {
            "min": "7992",
            "max": "8216",
            "value": "3240"
          },
          {
            "min": "8217",
            "max": "8447",
            "value": "3250"
          },
          {
            "min": "8448",
            "max": "8685",
            "value": "3260"
          },
          {
            "min": "8686",
            "max": "8930",
            "value": "3270"
          },
          {
            "min": "8931",
            "max": "9181",
            "value": "3280"
          },
          {
            "min": "9182",
            "max": "9440",
            "value": "3290"
          },
          {
            "min": "9441",
            "max": "9706",
            "value": "3300"
          },
          {
            "min": "9707",
            "max": "9979",
            "value": "3310"
          },
          {
            "min": "9980",
            "max": "10261",
            "value": "3320"
          },
          {
            "min": "10262",
            "max": "10550",
            "value": "3330"
          },
          {
            "min": "10551",
            "max": "10847",
            "value": "3340"
          },
          {
            "min": "10848",
            "max": "11152",
            "value": "3350"
          },
          {
            "min": "11153",
            "max": "11466",
            "value": "3360"
          },
          {
            "min": "11467",
            "max": "11789",
            "value": "3370"
          },
          {
            "min": "11790",
            "max": "12122",
            "value": "3380"
          },
          {
            "min": "12123",
            "max": "12463",
            "value": "3390"
          },
          {
            "min": "12464",
            "max": "12814",
            "value": "3400"
          },
          {
            "min": "12815",
            "max": "13175",
            "value": "3410"
          },
          {
            "min": "13176",
            "max": "13546",
            "value": "3420"
          },
          {
            "min": "13547",
            "max": "13928",
            "value": "3430"
          },
          {
            "min": "13929",
            "max": "14320",
            "value": "3440"
          },
          {
            "min": "14321",
            "max": "14723",
            "value": "3450"
          },
          {
            "min": "14724",
            "max": "15138",
            "value": "3460"
          },
          {
            "min": "15139",
            "max": "15564",
            "value": "3470"
          },
          {
            "min": "15565",
            "max": "16003",
            "value": "3480"
          },
          {
            "min": "16004",
            "max": "16454",
            "value": "3490"
          },
          {
            "min": "16455",
            "max": "16917",
            "value": "3500"
          },
          {
            "min": "16918",
            "max": "17394",
            "value": "3510"
          },
          {
            "min": "17395",
            "max": "17884",
            "value": "3520"
          },
          {
            "min": "17885",
            "max": "18387",
            "value": "3530"
          },
          {
            "min": "18388",
            "max": "18905",
            "value": "3540"
          },
          {
            "min": "18906",
            "max": "19438",
            "value": "3550"
          },
          {
            "min": "19439",
            "max": "19985",
            "value": "3560"
          },
          {
            "min": "19986",
            "max": "20548",
            "value": "3570"
          },
          {
            "min": "20549",
            "max": "21127",
            "value": "3580"
          },
          {
            "min": "21128",
            "max": "21722",
            "value": "3590"
          },
          {
            "min": "21723",
            "max": "22334",
            "value": "3600"
          },
          {
            "min": "22335",
            "max": "22963",
            "value": "3610"
          },
          {
            "min": "22964",
            "max": "23610",
            "value": "3620"
          },
          {
            "min": "23611",
            "max": "24275",
            "value": "3630"
          },
          {
            "min": "24276",
            "max": "24959",
            "value": "3640"
          },
          {
            "min": "24960",
            "max": "25662",
            "value": "3650"
          },
          {
            "min": "25663",
            "max": "26385",
            "value": "3660"
          },
          {
            "min": "26386",
            "max": "27128",
            "value": "3670"
          },
          {
            "min": "27129",
            "max": "27892",
            "value": "3680"
          },
          {
            "min": "27893",
            "max": "28678",
            "value": "3690"
          },
          {
            "min": "28679",
            "max": "29485",
            "value": "3700"
          },
          {
            "min": "29486",
            "max": "30316",
            "value": "3710"
          },
          {
            "min": "30317",
            "max": "31170",
            "value": "3720"
          },
          {
            "min": "31171",
            "max": "32048",
            "value": "3730"
          },
          {
            "min": "32049",
            "max": "32951",
            "value": "3740"
          },
          {
            "min": "32952",
            "max": "33879",
            "value": "3750"
          },
          {
            "min": "33880",
            "max": "34833",
            "value": "3760"
          },
          {
            "min": "34834",
            "max": "35814",
            "value": "3770"
          },
          {
            "min": "35815",
            "max": "36823",
            "value": "3780"
          },
          {
            "min": "36824",
            "max": "37860",
            "value": "3790"
          },
          {
            "min": "37861",
            "max": "38927",
            "value": "3800"
          },
          {
            "min": "38928",
            "max": "40023",
            "value": "3810"
          },
          {
            "min": "40024",
            "max": "41150",
            "value": "3820"
          },
          {
            "min": "41151",
            "max": "42309",
            "value": "3830"
          },
          {
            "min": "42310",
            "max": "43501",
            "value": "3840"
          },
          {
            "min": "43502",
            "max": "44727",
            "value": "3850"
          },
          {
            "min": "44728",
            "max": "45986",
            "value": "3860"
          },
          {
            "min": "45987",
            "max": "47282",
            "value": "3870"
          },
          {
            "min": "47283",
            "max": "48613",
            "value": "3880"
          },
          {
            "min": "48614",
            "max": "49983",
            "value": "3890"
          },
          {
            "min": "49984",
            "max": "51391",
            "value": "3900"
          },
          {
            "min": "51392",
            "max": "52838",
            "value": "3910"
          },
          {
            "min": "52839",
            "max": "54327",
            "value": "3920"
          },
          {
            "min": "54328",
            "max": "55857",
            "value": "3930"
          },
          {
            "min": "55858",
            "max": "57430",
            "value": "3940"
          },
          {
            "min": "57431",
            "max": "59048",
            "value": "3950"
          },
          {
            "min": "59049",
            "max": "60711",
            "value": "3960"
          },
          {
            "min": "60712",
            "max": "62421",
            "value": "3970"
          },
          {
            "min": "62422",
            "max": "64179",
            "value": "3980"
          },
          {
            "min": "64180",
            "max": "65987",
            "value": "3990"
          },
          {
            "min": "65988",
            "max": "67846",
            "value": "4000"
          },
          {
            "min": "67847",
            "max": "69757",
            "value": "4010"
          },
          {
            "min": "69758",
            "max": "71722",
            "value": "4020"
          },
          {
            "min": "71723",
            "max": "73742",
            "value": "4030"
          },
          {
            "min": "73743",
            "max": "75819",
            "value": "4040"
          },
          {
            "min": "75820",
            "max": "77955",
            "value": "4050"
          },
          {
            "min": "77956",
            "max": "80150",
            "value": "4060"
          },
          {
            "min": "80151",
            "max": "82408",
            "value": "4070"
          },
          {
            "min": "82409",
            "max": "84729",
            "value": "4080"
          },
          {
            "min": "84730",
            "max": "87116",
            "value": "4090"
          },
          {
            "min": "87117",
            "max": "89570",
            "value": "4100"
          },
          {
            "min": "89571",
            "max": "92093",
            "value": "4110"
          },
          {
            "min": "92094",
            "max": "94687",
            "value": "4120"
          },
          {
            "min": "94688",
            "max": "97354",
            "value": "4130"
          },
          {
            "min": "97355",
            "max": "100096",
            "value": "4140"
          },
          {
            "min": "100097",
            "max": "102915",
            "value": "4150"
          },
          {
            "min": "102916",
            "max": "105814",
            "value": "4160"
          },
          {
            "min": "105815",
            "max": "108795",
            "value": "4170"
          },
          {
            "min": "108796",
            "max": "111859",
            "value": "4180"
          },
          {
            "min": "111860",
            "max": "115010",
            "value": "4190"
          },
          {
            "min": "115011",
            "max": "118249",
            "value": "4200"
          },
          {
            "min": "118250",
            "max": "121580",
            "value": "4210"
          },
          {
            "min": "121581",
            "max": "125005",
            "value": "4220"
          },
          {
            "min": "125006",
            "max": "128526",
            "value": "4230"
          },
          {
            "min": "128527",
            "max": "132146",
            "value": "4240"
          },
          {
            "min": "132147",
            "max": "135868",
            "value": "4250"
          },
          {
            "min": "135869",
            "max": "139695",
            "value": "4260"
          },
          {
            "min": "139696",
            "max": "143630",
            "value": "4270"
          },
          {
            "min": "143631",
            "max": "147676",
            "value": "4280"
          },
          {
            "min": "147677",
            "max": "151835",
            "value": "4290"
          },
          {
            "min": "151836",
            "max": "156112",
            "value": "4300"
          },
          {
            "min": "156113",
            "max": "160509",
            "value": "4310"
          },
          {
            "min": "160510",
            "max": "165031",
            "value": "4320"
          },
          {
            "min": "165032",
            "max": "169679",
            "value": "4330"
          },
          {
            "min": "169680",
            "max": "174458",
            "value": "4340"
          },
          {
            "min": "174459",
            "max": "179372",
            "value": "4350"
          },
          {
            "min": "179373",
            "max": "184425",
            "value": "4360"
          },
          {
            "min": "184426",
            "max": "189620",
            "value": "4370"
          },
          {
            "min": "189621",
            "max": "194961",
            "value": "4380"
          },
          {
            "min": "194962",
            "max": "200452",
            "value": "4390"
          },
          {
            "min": "200453",
            "max": "206098",
            "value": "4400"
          },
          {
            "min": "206099",
            "max": "211904",
            "value": "4410"
          },
          {
            "min": "211905",
            "max": "217872",
            "value": "4420"
          },
          {
            "min": "217873",
            "max": "224009",
            "value": "4430"
          },
          {
            "min": "224010",
            "max": "230319",
            "value": "4440"
          },
          {
            "min": "230320",
            "max": "236806",
            "value": "4450"
          },
          {
            "min": "236807",
            "max": "243477",
            "value": "4460"
          },
          {
            "min": "243478",
            "max": "250335",
            "value": "4470"
          },
          {
            "min": "250336",
            "max": "257386",
            "value": "4480"
          },
          {
            "min": "257387",
            "max": "264636",
            "value": "4490"
          },
          {
            "min": "264637",
            "max": "272090",
            "value": "4500"
          },
          {
            "min": "272091",
            "max": "279754",
            "value": "4510"
          },
          {
            "min": "279755",
            "max": "287634",
            "value": "4520"
          },
          {
            "min": "287635",
            "max": "295735",
            "value": "4530"
          },
          {
            "min": "295736",
            "max": "304065",
            "value": "4540"
          },
          {
            "min": "304066",
            "max": "312630",
            "value": "4550"
          },
          {
            "min": "312631",
            "max": "321436",
            "value": "4560"
          },
          {
            "min": "321437",
            "max": "330490",
            "value": "4570"
          },
          {
            "min": "330491",
            "max": "339799",
            "value": "4580"
          },
          {
            "min": "339800",
            "max": "349370",
            "value": "4590"
          },
          {
            "min": "349371",
            "max": "359211",
            "value": "4600"
          },
          {
            "min": "359212",
            "max": "369329",
            "value": "4610"
          },
          {
            "min": "369330",
            "max": "379732",
            "value": "4620"
          },
          {
            "min": "379733",
            "max": "390428",
            "value": "4630"
          },
          {
            "min": "390429",
            "max": "401425",
            "value": "4640"
          },
          {
            "min": "401426",
            "max": "412732",
            "value": "4650"
          },
          {
            "min": "412733",
            "max": "424358",
            "value": "4660"
          },
          {
            "min": "424359",
            "max": "436311",
            "value": "4670"
          },
          {
            "min": "436312",
            "max": "448600",
            "value": "4680"
          },
          {
            "min": "448601",
            "max": "461236",
            "value": "4690"
          },
          {
            "min": "461237",
            "max": "474228",
            "value": "4700"
          },
          {
            "min": "474229",
            "max": "487586",
            "value": "4710"
          },
          {
            "min": "487587",
            "max": "501320",
            "value": "4720"
          },
          {
            "min": "501321",
            "max": "515440",
            "value": "4730"
          },
          {
            "min": "515441",
            "max": "529959",
            "value": "4740"
          },
          {
            "min": "529960",
            "max": "544886",
            "value": "4750"
          },
          {
            "min": "544887",
            "max": "560234",
            "value": "4760"
          },
          {
            "min": "560235",
            "max": "576014",
            "value": "4770"
          },
          {
            "min": "576015",
            "max": "592239",
            "value": "4780"
          },
          {
            "min": "592240",
            "max": "608921",
            "value": "4790"
          },
          {
            "min": "608922",
            "max": "626072",
            "value": "4800"
          },
          {
            "min": "626073",
            "max": "643707",
            "value": "4810"
          },
          {
            "min": "643708",
            "max": "661839",
            "value": "4820"
          },
          {
            "min": "661840",
            "max": "680481",
            "value": "4830"
          },
          {
            "min": "680482",
            "max": "699648",
            "value": "4840"
          },
          {
            "min": "699649",
            "max": "719355",
            "value": "4850"
          },
          {
            "min": "719356",
            "max": "739617",
            "value": "4860"
          },
          {
            "min": "739618",
            "max": "760450",
            "value": "4870"
          },
          {
            "min": "760451",
            "max": "781870",
            "value": "4880"
          },
          {
            "min": "781871",
            "max": "803893",
            "value": "4890"
          },
          {
            "min": "803894",
            "max": "826537",
            "value": "4900"
          },
          {
            "min": "826538",
            "max": "849818",
            "value": "4910"
          },
          {
            "min": "849819",
            "max": "873755",
            "value": "4920"
          },
          {
            "min": "873756",
            "max": "898366",
            "value": "4930"
          },
          {
            "min": "898367",
            "max": "923670",
            "value": "4940"
          },
          {
            "min": "923671",
            "max": "949688",
            "value": "4950"
          },
          {
            "min": "949689",
            "max": "976438",
            "value": "4960"
          },
          {
            "min": "976439",
            "max": "1003941",
            "value": "4970"
          },
          {
            "min": "1003942",
            "max": "1032219",
            "value": "4980"
          },
          {
            "min": "1032220",
            "max": "1061294",
            "value": "4990"
          },
          {
            "min": "1061295",
            "max": "1091188",
            "value": "5000"
          },
          {
            "min": "1091189",
            "max": "1121923",
            "value": "5010"
          },
          {
            "min": "1121924",
            "max": "1153525",
            "value": "5020"
          },
          {
            "min": "1153526",
            "max": "1186016",
            "value": "5030"
          },
          {
            "min": "1186017",
            "max": "1219423",
            "value": "5040"
          },
          {
            "min": "1219424",
            "max": "1253771",
            "value": "5050"
          },
          {
            "min": "1253772",
            "max": "1289086",
            "value": "5060"
          },
          {
            "min": "1289087",
            "max": "1325396",
            "value": "5070"
          },
          {
            "min": "1325397",
            "max": "1362729",
            "value": "5080"
          },
          {
            "min": "1362730",
            "max": "1401113",
            "value": "5090"
          },
          {
            "min": "1401114",
            "max": "1440578",
            "value": "5100"
          },
          {
            "min": "1440579",
            "max": "1481155",
            "value": "5110"
          },
          {
            "min": "1481156",
            "max": "1522875",
            "value": "5120"
          },
          {
            "min": "1522876",
            "max": "1565770",
            "value": "5130"
          },
          {
            "min": "1565771",
            "max": "1609874",
            "value": "5140"
          },
          {
            "min": "1609875",
            "max": "1655219",
            "value": "5150"
          },
          {
            "min": "1655220",
            "max": "1701842",
            "value": "5160"
          },
          {
            "min": "1701843",
            "max": "1749778",
            "value": "5170"
          },
          {
            "min": "1749779",
            "max": "1799065",
            "value": "5180"
          },
          {
            "min": "1799066",
            "max": "1849739",
            "value": "5190"
          },
          {
            "min": "1849740",
            "max": "1901841",
            "value": "5200"
          },
          {
            "min": "1901842",
            "max": "1955411",
            "value": "5210"
          },
          {
            "min": "1955412",
            "max": "2010489",
            "value": "5220"
          },
          {
            "min": "2010490",
            "max": "2067119",
            "value": "5230"
          },
          {
            "min": "2067120",
            "max": "2125344",
            "value": "5240"
          },
          {
            "min": "2125345",
            "max": "2185209",
            "value": "5250"
          },
          {
            "min": "2185210",
            "max": "2246760",
            "value": "5260"
          },
          {
            "min": "2246761",
            "max": "2310045",
            "value": "5270"
          },
          {
            "min": "2310046",
            "max": "2375112",
            "value": "5280"
          },
          {
            "min": "2375113",
            "max": "2442013",
            "value": "5290"
          },
          {
            "min": "2442014",
            "max": "2510797",
            "value": "5300"
          },
          {
            "min": "2510798",
            "max": "2581519",
            "value": "5310"
          },
          {
            "min": "2581520",
            "max": "2654234",
            "value": "5320"
          },
          {
            "min": "2654235",
            "max": "2728996",
            "value": "5330"
          },
          {
            "min": "2728997",
            "max": "2805864",
            "value": "5340"
          },
          {
            "min": "2805865",
            "max": "2884897",
            "value": "5350"
          },
          {
            "min": "2884898",
            "max": "2966157",
            "value": "5360"
          },
          {
            "min": "2966158",
            "max": "3049705",
            "value": "5370"
          },
          {
            "min": "3049706",
            "max": "3135606",
            "value": "5380"
          },
          {
            "min": "3135607",
            "max": "3223928",
            "value": "5390"
          },
          {
            "min": "3223929",
            "max": "3314737",
            "value": "5400"
          },
          {
            "min": "3314738",
            "max": "3408103",
            "value": "5410"
          },
          {
            "min": "3408104",
            "max": "3504100",
            "value": "5420"
          },
          {
            "min": "3504101",
            "max": "3602801",
            "value": "5430"
          },
          {
            "min": "3602802",
            "max": "3704281",
            "value": "5440"
          },
          {
            "min": "3704282",
            "max": "3808621",
            "value": "5450"
          },
          {
            "min": "3808622",
            "max": "3915899",
            "value": "5460"
          },
          {
            "min": "3915900",
            "max": "4026199",
            "value": "5470"
          },
          {
            "min": "4026200",
            "max": "4139605",
            "value": "5480"
          },
          {
            "min": "4139606",
            "max": "4256206",
            "value": "5490"
          },
          {
            "min": "4256207",
            "max": "4376092",
            "value": "5500"
          },
          {
            "min": "4376093",
            "max": "4499354",
            "value": "5510"
          },
          {
            "min": "4499355",
            "max": "4626088",
            "value": "5520"
          },
          {
            "min": "4626089",
            "max": "4756392",
            "value": "5530"
          },
          {
            "min": "4756393",
            "max": "4890366",
            "value": "5540"
          },
          {
            "min": "4890367",
            "max": "5028114",
            "value": "5550"
          },
          {
            "min": "5028115",
            "max": "5169741",
            "value": "5560"
          },
          {
            "min": "5169742",
            "max": "5315358",
            "value": "5570"
          },
          {
            "min": "5315359",
            "max": "5465077",
            "value": "5580"
          },
          {
            "min": "5465078",
            "max": "5619013",
            "value": "5590"
          },
          {
            "min": "5619014",
            "max": "5777285",
            "value": "5600"
          },
          {
            "min": "5777286",
            "max": "5940015",
            "value": "5610"
          },
          {
            "min": "5940016",
            "max": "5999994",
            "value": "5620"
          }
        ],
        "construction": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "170"
          },
          {
            "min": "3",
            "max": "3",
            "value": "260"
          },
          {
            "min": "4",
            "max": "4",
            "value": "330"
          },
          {
            "min": "5",
            "max": "5",
            "value": "390"
          },
          {
            "min": "6",
            "max": "6",
            "value": "430"
          },
          {
            "min": "7",
            "max": "7",
            "value": "470"
          },
          {
            "min": "8",
            "max": "8",
            "value": "500"
          },
          {
            "min": "9",
            "max": "9",
            "value": "530"
          },
          {
            "min": "10",
            "max": "10",
            "value": "550"
          },
          {
            "min": "11",
            "max": "11",
            "value": "580"
          },
          {
            "min": "12",
            "max": "12",
            "value": "600"
          },
          {
            "min": "13",
            "max": "13",
            "value": "620"
          },
          {
            "min": "14",
            "max": "14",
            "value": "630"
          },
          {
            "min": "15",
            "max": "15",
            "value": "650"
          },
          {
            "min": "16",
            "max": "16",
            "value": "670"
          },
          {
            "min": "17",
            "max": "17",
            "value": "680"
          },
          {
            "min": "18",
            "max": "18",
            "value": "690"
          },
          {
            "min": "19",
            "max": "19",
            "value": "710"
          },
          {
            "min": "20",
            "max": "20",
            "value": "720"
          },
          {
            "min": "21",
            "max": "21",
            "value": "730"
          },
          {
            "min": "22",
            "max": "22",
            "value": "740"
          },
          {
            "min": "23",
            "max": "23",
            "value": "750"
          },
          {
            "min": "24",
            "max": "24",
            "value": "760"
          },
          {
            "min": "25",
            "max": "25",
            "value": "770"
          },
          {
            "min": "26",
            "max": "26",
            "value": "780"
          },
          {
            "min": "27",
            "max": "27",
            "value": "790"
          },
          {
            "min": "28",
            "max": "28",
            "value": "800"
          },
          {
            "min": "29",
            "max": "29",
            "value": "810"
          },
          {
            "min": "30",
            "max": "31",
            "value": "820"
          },
          {
            "min": "32",
            "max": "32",
            "value": "830"
          },
          {
            "min": "33",
            "max": "33",
            "value": "840"
          },
          {
            "min": "34",
            "max": "35",
            "value": "850"
          },
          {
            "min": "36",
            "max": "36",
            "value": "860"
          },
          {
            "min": "37",
            "max": "38",
            "value": "870"
          },
          {
            "min": "39",
            "max": "39",
            "value": "880"
          },
          {
            "min": "40",
            "max": "41",
            "value": "890"
          },
          {
            "min": "42",
            "max": "43",
            "value": "900"
          },
          {
            "min": "44",
            "max": "45",
            "value": "910"
          },
          {
            "min": "46",
            "max": "47",
            "value": "920"
          },
          {
            "min": "48",
            "max": "49",
            "value": "930"
          },
          {
            "min": "50",
            "max": "51",
            "value": "940"
          },
          {
            "min": "52",
            "max": "53",
            "value": "950"
          },
          {
            "min": "54",
            "max": "55",
            "value": "960"
          },
          {
            "min": "56",
            "max": "58",
            "value": "970"
          },
          {
            "min": "59",
            "max": "60",
            "value": "980"
          },
          {
            "min": "61",
            "max": "63",
            "value": "990"
          },
          {
            "min": "64",
            "max": "65",
            "value": "1000"
          },
          {
            "min": "66",
            "max": "68",
            "value": "1010"
          },
          {
            "min": "69",
            "max": "71",
            "value": "1020"
          },
          {
            "min": "72",
            "max": "74",
            "value": "1030"
          },
          {
            "min": "75",
            "max": "77",
            "value": "1040"
          },
          {
            "min": "78",
            "max": "81",
            "value": "1050"
          },
          {
            "min": "82",
            "max": "84",
            "value": "1060"
          },
          {
            "min": "85",
            "max": "88",
            "value": "1070"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1080"
          },
          {
            "min": "92",
            "max": "95",
            "value": "1090"
          },
          {
            "min": "96",
            "max": "99",
            "value": "1100"
          },
          {
            "min": "100",
            "max": "104",
            "value": "1110"
          },
          {
            "min": "105",
            "max": "108",
            "value": "1120"
          },
          {
            "min": "109",
            "max": "113",
            "value": "1130"
          },
          {
            "min": "114",
            "max": "118",
            "value": "1140"
          },
          {
            "min": "119",
            "max": "123",
            "value": "1150"
          },
          {
            "min": "124",
            "max": "128",
            "value": "1160"
          },
          {
            "min": "129",
            "max": "133",
            "value": "1170"
          },
          {
            "min": "134",
            "max": "139",
            "value": "1180"
          },
          {
            "min": "140",
            "max": "145",
            "value": "1190"
          },
          {
            "min": "146",
            "max": "151",
            "value": "1200"
          },
          {
            "min": "152",
            "max": "157",
            "value": "1210"
          },
          {
            "min": "158",
            "max": "164",
            "value": "1220"
          },
          {
            "min": "165",
            "max": "171",
            "value": "1230"
          },
          {
            "min": "172",
            "max": "179",
            "value": "1240"
          },
          {
            "min": "180",
            "max": "186",
            "value": "1250"
          },
          {
            "min": "187",
            "max": "194",
            "value": "1260"
          },
          {
            "min": "195",
            "max": "202",
            "value": "1270"
          },
          {
            "min": "203",
            "max": "211",
            "value": "1280"
          },
          {
            "min": "212",
            "max": "220",
            "value": "1290"
          },
          {
            "min": "221",
            "max": "229",
            "value": "1300"
          },
          {
            "min": "230",
            "max": "239",
            "value": "1310"
          },
          {
            "min": "240",
            "max": "249",
            "value": "1320"
          },
          {
            "min": "250",
            "max": "260",
            "value": "1330"
          },
          {
            "min": "261",
            "max": "271",
            "value": "1340"
          },
          {
            "min": "272",
            "max": "283",
            "value": "1350"
          },
          {
            "min": "284",
            "max": "295",
            "value": "1360"
          },
          {
            "min": "296",
            "max": "307",
            "value": "1370"
          },
          {
            "min": "308",
            "max": "320",
            "value": "1380"
          },
          {
            "min": "321",
            "max": "334",
            "value": "1390"
          },
          {
            "min": "335",
            "max": "348",
            "value": "1400"
          },
          {
            "min": "349",
            "max": "363",
            "value": "1410"
          },
          {
            "min": "364",
            "max": "378",
            "value": "1420"
          },
          {
            "min": "379",
            "max": "395",
            "value": "1430"
          },
          {
            "min": "396",
            "max": "411",
            "value": "1440"
          },
          {
            "min": "412",
            "max": "429",
            "value": "1450"
          },
          {
            "min": "430",
            "max": "447",
            "value": "1460"
          },
          {
            "min": "448",
            "max": "466",
            "value": "1470"
          },
          {
            "min": "467",
            "max": "486",
            "value": "1480"
          },
          {
            "min": "487",
            "max": "507",
            "value": "1490"
          },
          {
            "min": "508",
            "max": "528",
            "value": "1500"
          },
          {
            "min": "529",
            "max": "551",
            "value": "1510"
          },
          {
            "min": "552",
            "max": "574",
            "value": "1520"
          },
          {
            "min": "575",
            "max": "599",
            "value": "1530"
          },
          {
            "min": "600",
            "max": "624",
            "value": "1540"
          },
          {
            "min": "625",
            "max": "651",
            "value": "1550"
          },
          {
            "min": "652",
            "max": "679",
            "value": "1560"
          },
          {
            "min": "680",
            "max": "708",
            "value": "1570"
          },
          {
            "min": "709",
            "max": "738",
            "value": "1580"
          },
          {
            "min": "739",
            "max": "769",
            "value": "1590"
          },
          {
            "min": "770",
            "max": "802",
            "value": "1600"
          },
          {
            "min": "803",
            "max": "836",
            "value": "1610"
          },
          {
            "min": "837",
            "max": "872",
            "value": "1620"
          },
          {
            "min": "873",
            "max": "909",
            "value": "1630"
          },
          {
            "min": "910",
            "max": "947",
            "value": "1640"
          },
          {
            "min": "948",
            "max": "988",
            "value": "1650"
          },
          {
            "min": "989",
            "max": "1030",
            "value": "1660"
          },
          {
            "min": "1031",
            "max": "1074",
            "value": "1670"
          },
          {
            "min": "1075",
            "max": "1119",
            "value": "1680"
          },
          {
            "min": "1120",
            "max": "1167",
            "value": "1690"
          },
          {
            "min": "1168",
            "max": "1217",
            "value": "1700"
          },
          {
            "min": "1218",
            "max": "1268",
            "value": "1710"
          },
          {
            "min": "1269",
            "max": "1322",
            "value": "1720"
          },
          {
            "min": "1323",
            "max": "1379",
            "value": "1730"
          },
          {
            "min": "1380",
            "max": "1437",
            "value": "1740"
          },
          {
            "min": "1438",
            "max": "1498",
            "value": "1750"
          },
          {
            "min": "1499",
            "max": "1562",
            "value": "1760"
          },
          {
            "min": "1563",
            "max": "1629",
            "value": "1770"
          },
          {
            "min": "1630",
            "max": "1698",
            "value": "1780"
          },
          {
            "min": "1699",
            "max": "1770",
            "value": "1790"
          },
          {
            "min": "1771",
            "max": "1846",
            "value": "1800"
          },
          {
            "min": "1847",
            "max": "1924",
            "value": "1810"
          },
          {
            "min": "1925",
            "max": "2006",
            "value": "1820"
          },
          {
            "min": "2007",
            "max": "2091",
            "value": "1830"
          },
          {
            "min": "2092",
            "max": "2180",
            "value": "1840"
          },
          {
            "min": "2181",
            "max": "2273",
            "value": "1850"
          },
          {
            "min": "2274",
            "max": "2370",
            "value": "1860"
          },
          {
            "min": "2371",
            "max": "2471",
            "value": "1870"
          },
          {
            "min": "2472",
            "max": "2576",
            "value": "1880"
          },
          {
            "min": "2577",
            "max": "2686",
            "value": "1890"
          },
          {
            "min": "2687",
            "max": "2800",
            "value": "1900"
          },
          {
            "min": "2801",
            "max": "2919",
            "value": "1910"
          },
          {
            "min": "2920",
            "max": "3043",
            "value": "1920"
          },
          {
            "min": "3044",
            "max": "3173",
            "value": "1930"
          },
          {
            "min": "3174",
            "max": "3308",
            "value": "1940"
          },
          {
            "min": "3309",
            "max": "3448",
            "value": "1950"
          },
          {
            "min": "3449",
            "max": "3595",
            "value": "1960"
          },
          {
            "min": "3596",
            "max": "3748",
            "value": "1970"
          },
          {
            "min": "3749",
            "max": "3908",
            "value": "1980"
          },
          {
            "min": "3909",
            "max": "4074",
            "value": "1990"
          },
          {
            "min": "4075",
            "max": "4247",
            "value": "2000"
          },
          {
            "min": "4248",
            "max": "4428",
            "value": "2010"
          },
          {
            "min": "4429",
            "max": "4616",
            "value": "2020"
          },
          {
            "min": "4617",
            "max": "4813",
            "value": "2030"
          },
          {
            "min": "4814",
            "max": "5018",
            "value": "2040"
          },
          {
            "min": "5019",
            "max": "5231",
            "value": "2050"
          },
          {
            "min": "5232",
            "max": "5454",
            "value": "2060"
          },
          {
            "min": "5455",
            "max": "5686",
            "value": "2070"
          },
          {
            "min": "5687",
            "max": "5928",
            "value": "2080"
          },
          {
            "min": "5929",
            "max": "6180",
            "value": "2090"
          },
          {
            "min": "6181",
            "max": "6443",
            "value": "2100"
          },
          {
            "min": "6444",
            "max": "6717",
            "value": "2110"
          },
          {
            "min": "6718",
            "max": "7003",
            "value": "2120"
          },
          {
            "min": "7004",
            "max": "7301",
            "value": "2130"
          },
          {
            "min": "7302",
            "max": "7612",
            "value": "2140"
          },
          {
            "min": "7613",
            "max": "7936",
            "value": "2150"
          },
          {
            "min": "7937",
            "max": "8273",
            "value": "2160"
          },
          {
            "min": "8274",
            "max": "8625",
            "value": "2170"
          },
          {
            "min": "8626",
            "max": "8992",
            "value": "2180"
          },
          {
            "min": "8993",
            "max": "9375",
            "value": "2190"
          },
          {
            "min": "9376",
            "max": "9774",
            "value": "2200"
          },
          {
            "min": "9775",
            "max": "10190",
            "value": "2210"
          },
          {
            "min": "10191",
            "max": "10623",
            "value": "2220"
          },
          {
            "min": "10624",
            "max": "11075",
            "value": "2230"
          },
          {
            "min": "11076",
            "max": "11546",
            "value": "2240"
          },
          {
            "min": "11547",
            "max": "12038",
            "value": "2250"
          },
          {
            "min": "12039",
            "max": "12550",
            "value": "2260"
          },
          {
            "min": "12551",
            "max": "13084",
            "value": "2270"
          },
          {
            "min": "13085",
            "max": "13640",
            "value": "2280"
          },
          {
            "min": "13641",
            "max": "14221",
            "value": "2290"
          },
          {
            "min": "14222",
            "max": "14826",
            "value": "2300"
          },
          {
            "min": "14827",
            "max": "15457",
            "value": "2310"
          },
          {
            "min": "15458",
            "max": "16114",
            "value": "2320"
          },
          {
            "min": "16115",
            "max": "16800",
            "value": "2330"
          },
          {
            "min": "16801",
            "max": "17515",
            "value": "2340"
          },
          {
            "min": "17516",
            "max": "18260",
            "value": "2350"
          },
          {
            "min": "18261",
            "max": "19037",
            "value": "2360"
          },
          {
            "min": "19038",
            "max": "19847",
            "value": "2370"
          },
          {
            "min": "19848",
            "max": "20691",
            "value": "2380"
          },
          {
            "min": "20692",
            "max": "21572",
            "value": "2390"
          },
          {
            "min": "21573",
            "max": "22490",
            "value": "2400"
          },
          {
            "min": "22491",
            "max": "23447",
            "value": "2410"
          },
          {
            "min": "23448",
            "max": "24444",
            "value": "2420"
          },
          {
            "min": "24445",
            "max": "25484",
            "value": "2430"
          },
          {
            "min": "25485",
            "max": "26568",
            "value": "2440"
          },
          {
            "min": "26569",
            "max": "27699",
            "value": "2450"
          },
          {
            "min": "27700",
            "max": "28877",
            "value": "2460"
          },
          {
            "min": "28878",
            "max": "30106",
            "value": "2470"
          },
          {
            "min": "30107",
            "max": "31387",
            "value": "2480"
          },
          {
            "min": "31388",
            "max": "32722",
            "value": "2490"
          },
          {
            "min": "32723",
            "max": "34115",
            "value": "2500"
          },
          {
            "min": "34116",
            "max": "35566",
            "value": "2510"
          },
          {
            "min": "35567",
            "max": "37080",
            "value": "2520"
          },
          {
            "min": "37081",
            "max": "38657",
            "value": "2530"
          },
          {
            "min": "38658",
            "max": "40302",
            "value": "2540"
          },
          {
            "min": "40303",
            "max": "42017",
            "value": "2550"
          },
          {
            "min": "42018",
            "max": "43804",
            "value": "2560"
          },
          {
            "min": "43805",
            "max": "45668",
            "value": "2570"
          },
          {
            "min": "45669",
            "max": "47611",
            "value": "2580"
          },
          {
            "min": "47612",
            "max": "49637",
            "value": "2590"
          },
          {
            "min": "49638",
            "max": "51749",
            "value": "2600"
          },
          {
            "min": "51750",
            "max": "53951",
            "value": "2610"
          },
          {
            "min": "53952",
            "max": "56246",
            "value": "2620"
          },
          {
            "min": "56247",
            "max": "58639",
            "value": "2630"
          },
          {
            "min": "58640",
            "max": "61134",
            "value": "2640"
          },
          {
            "min": "61135",
            "max": "63735",
            "value": "2650"
          },
          {
            "min": "63736",
            "max": "66447",
            "value": "2660"
          },
          {
            "min": "66448",
            "max": "69274",
            "value": "2670"
          },
          {
            "min": "69275",
            "max": "72222",
            "value": "2680"
          },
          {
            "min": "72223",
            "max": "75294",
            "value": "2690"
          },
          {
            "min": "75295",
            "max": "78498",
            "value": "2700"
          },
          {
            "min": "78499",
            "max": "81838",
            "value": "2710"
          },
          {
            "min": "81839",
            "max": "85320",
            "value": "2720"
          },
          {
            "min": "85321",
            "max": "88950",
            "value": "2730"
          },
          {
            "min": "88951",
            "max": "92734",
            "value": "2740"
          },
          {
            "min": "92735",
            "max": "96680",
            "value": "2750"
          },
          {
            "min": "96681",
            "max": "100793",
            "value": "2760"
          },
          {
            "min": "100794",
            "max": "105082",
            "value": "2770"
          },
          {
            "min": "105083",
            "max": "109553",
            "value": "2780"
          },
          {
            "min": "109554",
            "max": "114214",
            "value": "2790"
          },
          {
            "min": "114215",
            "max": "119073",
            "value": "2800"
          },
          {
            "min": "119074",
            "max": "124140",
            "value": "2810"
          },
          {
            "min": "124141",
            "max": "129421",
            "value": "2820"
          },
          {
            "min": "129422",
            "max": "134928",
            "value": "2830"
          },
          {
            "min": "134929",
            "max": "140669",
            "value": "2840"
          },
          {
            "min": "140670",
            "max": "146654",
            "value": "2850"
          },
          {
            "min": "146655",
            "max": "152893",
            "value": "2860"
          },
          {
            "min": "152894",
            "max": "159399",
            "value": "2870"
          },
          {
            "min": "159400",
            "max": "166181",
            "value": "2880"
          },
          {
            "min": "166182",
            "max": "173251",
            "value": "2890"
          },
          {
            "min": "173252",
            "max": "180622",
            "value": "2900"
          },
          {
            "min": "180623",
            "max": "188307",
            "value": "2910"
          },
          {
            "min": "188308",
            "max": "196319",
            "value": "2920"
          },
          {
            "min": "196320",
            "max": "204672",
            "value": "2930"
          },
          {
            "min": "204673",
            "max": "213380",
            "value": "2940"
          },
          {
            "min": "213381",
            "max": "222459",
            "value": "2950"
          },
          {
            "min": "222460",
            "max": "231924",
            "value": "2960"
          },
          {
            "min": "231925",
            "max": "241792",
            "value": "2970"
          },
          {
            "min": "241793",
            "max": "252079",
            "value": "2980"
          },
          {
            "min": "252080",
            "max": "262804",
            "value": "2990"
          },
          {
            "min": "262805",
            "max": "273986",
            "value": "3000"
          },
          {
            "min": "273987",
            "max": "285643",
            "value": "3010"
          },
          {
            "min": "285644",
            "max": "297796",
            "value": "3020"
          },
          {
            "min": "297797",
            "max": "310467",
            "value": "3030"
          },
          {
            "min": "310468",
            "max": "323676",
            "value": "3040"
          },
          {
            "min": "323677",
            "max": "337447",
            "value": "3050"
          },
          {
            "min": "337448",
            "max": "351805",
            "value": "3060"
          },
          {
            "min": "351806",
            "max": "366773",
            "value": "3070"
          },
          {
            "min": "366774",
            "max": "382378",
            "value": "3080"
          },
          {
            "min": "382379",
            "max": "398647",
            "value": "3090"
          },
          {
            "min": "398648",
            "max": "415608",
            "value": "3100"
          },
          {
            "min": "415609",
            "max": "433291",
            "value": "3110"
          },
          {
            "min": "433292",
            "max": "451727",
            "value": "3120"
          },
          {
            "min": "451728",
            "max": "470946",
            "value": "3130"
          },
          {
            "min": "470947",
            "max": "490983",
            "value": "3140"
          },
          {
            "min": "490984",
            "max": "511873",
            "value": "3150"
          },
          {
            "min": "511874",
            "max": "533652",
            "value": "3160"
          },
          {
            "min": "533653",
            "max": "556357",
            "value": "3170"
          },
          {
            "min": "556358",
            "max": "580028",
            "value": "3180"
          },
          {
            "min": "580029",
            "max": "604707",
            "value": "3190"
          },
          {
            "min": "604708",
            "max": "630435",
            "value": "3200"
          },
          {
            "min": "630436",
            "max": "657258",
            "value": "3210"
          },
          {
            "min": "657259",
            "max": "685223",
            "value": "3220"
          },
          {
            "min": "685224",
            "max": "714377",
            "value": "3230"
          },
          {
            "min": "714378",
            "max": "744771",
            "value": "3240"
          },
          {
            "min": "744772",
            "max": "776459",
            "value": "3250"
          },
          {
            "min": "776460",
            "max": "809495",
            "value": "3260"
          },
          {
            "min": "809496",
            "max": "843937",
            "value": "3270"
          },
          {
            "min": "843938",
            "max": "879844",
            "value": "3280"
          },
          {
            "min": "879845",
            "max": "917278",
            "value": "3290"
          },
          {
            "min": "917279",
            "max": "956306",
            "value": "3300"
          },
          {
            "min": "956307",
            "max": "996993",
            "value": "3310"
          },
          {
            "min": "996994",
            "max": "1039412",
            "value": "3320"
          },
          {
            "min": "1039413",
            "max": "1083636",
            "value": "3330"
          },
          {
            "min": "1083637",
            "max": "1129742",
            "value": "3340"
          },
          {
            "min": "1129743",
            "max": "1177809",
            "value": "3350"
          },
          {
            "min": "1177810",
            "max": "1227921",
            "value": "3360"
          },
          {
            "min": "1227922",
            "max": "1280165",
            "value": "3370"
          },
          {
            "min": "1280166",
            "max": "1334632",
            "value": "3380"
          },
          {
            "min": "1334633",
            "max": "1391417",
            "value": "3390"
          },
          {
            "min": "1391418",
            "max": "1450617",
            "value": "3400"
          },
          {
            "min": "1450618",
            "max": "1512336",
            "value": "3410"
          },
          {
            "min": "1512337",
            "max": "1576682",
            "value": "3420"
          },
          {
            "min": "1576683",
            "max": "1643765",
            "value": "3430"
          },
          {
            "min": "1643766",
            "max": "1713702",
            "value": "3440"
          },
          {
            "min": "1713703",
            "max": "1786615",
            "value": "3450"
          },
          {
            "min": "1786616",
            "max": "1862629",
            "value": "3460"
          },
          {
            "min": "1862630",
            "max": "1941879",
            "value": "3470"
          },
          {
            "min": "1941880",
            "max": "2024500",
            "value": "3480"
          },
          {
            "min": "2024501",
            "max": "2110636",
            "value": "3490"
          },
          {
            "min": "2110637",
            "max": "2200437",
            "value": "3500"
          },
          {
            "min": "2200438",
            "max": "2294059",
            "value": "3510"
          },
          {
            "min": "2294060",
            "max": "2391664",
            "value": "3520"
          },
          {
            "min": "2391665",
            "max": "2493422",
            "value": "3530"
          },
          {
            "min": "2493423",
            "max": "2599509",
            "value": "3540"
          },
          {
            "min": "2599510",
            "max": "2710110",
            "value": "3550"
          },
          {
            "min": "2710111",
            "max": "2825417",
            "value": "3560"
          },
          {
            "min": "2825418",
            "max": "2945630",
            "value": "3570"
          },
          {
            "min": "2945631",
            "max": "3070957",
            "value": "3580"
          },
          {
            "min": "3070958",
            "max": "3201617",
            "value": "3590"
          },
          {
            "min": "3201618",
            "max": "3337836",
            "value": "3600"
          },
          {
            "min": "3337837",
            "max": "3479850",
            "value": "3610"
          },
          {
            "min": "3479851",
            "max": "3627907",
            "value": "3620"
          },
          {
            "min": "3627908",
            "max": "3782264",
            "value": "3630"
          },
          {
            "min": "3782265",
            "max": "3943187",
            "value": "3640"
          },
          {
            "min": "3943188",
            "max": "4110958",
            "value": "3650"
          },
          {
            "min": "4110959",
            "max": "4285866",
            "value": "3660"
          },
          {
            "min": "4285867",
            "max": "4468216",
            "value": "3670"
          },
          {
            "min": "4468217",
            "max": "4658325",
            "value": "3680"
          },
          {
            "min": "4658326",
            "max": "4856523",
            "value": "3690"
          },
          {
            "min": "4856524",
            "max": "5063153",
            "value": "3700"
          },
          {
            "min": "5063154",
            "max": "5278574",
            "value": "3710"
          },
          {
            "min": "5278575",
            "max": "5503161",
            "value": "3720"
          },
          {
            "min": "5503162",
            "max": "5737304",
            "value": "3730"
          },
          {
            "min": "5737305",
            "max": "5981408",
            "value": "3740"
          },
          {
            "min": "5981409",
            "max": "5999994",
            "value": "3750"
          }
        ],
        "it": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "260"
          },
          {
            "min": "3",
            "max": "3",
            "value": "420"
          },
          {
            "min": "4",
            "max": "4",
            "value": "530"
          },
          {
            "min": "5",
            "max": "5",
            "value": "610"
          },
          {
            "min": "6",
            "max": "6",
            "value": "680"
          },
          {
            "min": "7",
            "max": "7",
            "value": "740"
          },
          {
            "min": "8",
            "max": "8",
            "value": "790"
          },
          {
            "min": "9",
            "max": "9",
            "value": "830"
          },
          {
            "min": "10",
            "max": "10",
            "value": "870"
          },
          {
            "min": "11",
            "max": "11",
            "value": "910"
          },
          {
            "min": "12",
            "max": "12",
            "value": "940"
          },
          {
            "min": "13",
            "max": "13",
            "value": "970"
          },
          {
            "min": "14",
            "max": "14",
            "value": "1000"
          },
          {
            "min": "15",
            "max": "15",
            "value": "1030"
          },
          {
            "min": "16",
            "max": "16",
            "value": "1050"
          },
          {
            "min": "17",
            "max": "17",
            "value": "1080"
          },
          {
            "min": "18",
            "max": "18",
            "value": "1100"
          },
          {
            "min": "19",
            "max": "19",
            "value": "1120"
          },
          {
            "min": "20",
            "max": "20",
            "value": "1140"
          },
          {
            "min": "21",
            "max": "21",
            "value": "1160"
          },
          {
            "min": "22",
            "max": "22",
            "value": "1170"
          },
          {
            "min": "23",
            "max": "23",
            "value": "1190"
          },
          {
            "min": "24",
            "max": "24",
            "value": "1210"
          },
          {
            "min": "25",
            "max": "25",
            "value": "1220"
          },
          {
            "min": "26",
            "max": "26",
            "value": "1240"
          },
          {
            "min": "27",
            "max": "27",
            "value": "1250"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1270"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1280"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1290"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1300"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1320"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1330"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1340"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1350"
          },
          {
            "min": "36",
            "max": "36",
            "value": "1360"
          },
          {
            "min": "37",
            "max": "37",
            "value": "1370"
          },
          {
            "min": "38",
            "max": "38",
            "value": "1380"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1390"
          },
          {
            "min": "40",
            "max": "40",
            "value": "1400"
          },
          {
            "min": "41",
            "max": "41",
            "value": "1410"
          },
          {
            "min": "42",
            "max": "42",
            "value": "1420"
          },
          {
            "min": "43",
            "max": "43",
            "value": "1430"
          },
          {
            "min": "44",
            "max": "44",
            "value": "1440"
          },
          {
            "min": "45",
            "max": "46",
            "value": "1450"
          },
          {
            "min": "47",
            "max": "47",
            "value": "1460"
          },
          {
            "min": "48",
            "max": "48",
            "value": "1470"
          },
          {
            "min": "49",
            "max": "49",
            "value": "1480"
          },
          {
            "min": "50",
            "max": "51",
            "value": "1490"
          },
          {
            "min": "52",
            "max": "52",
            "value": "1500"
          },
          {
            "min": "53",
            "max": "53",
            "value": "1510"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1520"
          },
          {
            "min": "56",
            "max": "56",
            "value": "1530"
          },
          {
            "min": "57",
            "max": "58",
            "value": "1540"
          },
          {
            "min": "59",
            "max": "59",
            "value": "1550"
          },
          {
            "min": "60",
            "max": "61",
            "value": "1560"
          },
          {
            "min": "62",
            "max": "63",
            "value": "1570"
          },
          {
            "min": "64",
            "max": "64",
            "value": "1580"
          },
          {
            "min": "65",
            "max": "66",
            "value": "1590"
          },
          {
            "min": "67",
            "max": "68",
            "value": "1600"
          },
          {
            "min": "69",
            "max": "70",
            "value": "1610"
          },
          {
            "min": "71",
            "max": "71",
            "value": "1620"
          },
          {
            "min": "72",
            "max": "73",
            "value": "1630"
          },
          {
            "min": "74",
            "max": "75",
            "value": "1640"
          },
          {
            "min": "76",
            "max": "77",
            "value": "1650"
          },
          {
            "min": "78",
            "max": "79",
            "value": "1660"
          },
          {
            "min": "80",
            "max": "82",
            "value": "1670"
          },
          {
            "min": "83",
            "max": "84",
            "value": "1680"
          },
          {
            "min": "85",
            "max": "86",
            "value": "1690"
          },
          {
            "min": "87",
            "max": "88",
            "value": "1700"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1710"
          },
          {
            "min": "92",
            "max": "93",
            "value": "1720"
          },
          {
            "min": "94",
            "max": "96",
            "value": "1730"
          },
          {
            "min": "97",
            "max": "98",
            "value": "1740"
          },
          {
            "min": "99",
            "max": "101",
            "value": "1750"
          },
          {
            "min": "102",
            "max": "104",
            "value": "1760"
          },
          {
            "min": "105",
            "max": "106",
            "value": "1770"
          },
          {
            "min": "107",
            "max": "109",
            "value": "1780"
          },
          {
            "min": "110",
            "max": "112",
            "value": "1790"
          },
          {
            "min": "113",
            "max": "115",
            "value": "1800"
          },
          {
            "min": "116",
            "max": "118",
            "value": "1810"
          },
          {
            "min": "119",
            "max": "121",
            "value": "1820"
          },
          {
            "min": "122",
            "max": "125",
            "value": "1830"
          },
          {
            "min": "126",
            "max": "128",
            "value": "1840"
          },
          {
            "min": "129",
            "max": "131",
            "value": "1850"
          },
          {
            "min": "132",
            "max": "135",
            "value": "1860"
          },
          {
            "min": "136",
            "max": "138",
            "value": "1870"
          },
          {
            "min": "139",
            "max": "142",
            "value": "1880"
          },
          {
            "min": "143",
            "max": "146",
            "value": "1890"
          },
          {
            "min": "147",
            "max": "150",
            "value": "1900"
          },
          {
            "min": "151",
            "max": "154",
            "value": "1910"
          },
          {
            "min": "155",
            "max": "158",
            "value": "1920"
          },
          {
            "min": "159",
            "max": "162",
            "value": "1930"
          },
          {
            "min": "163",
            "max": "167",
            "value": "1940"
          },
          {
            "min": "168",
            "max": "171",
            "value": "1950"
          },
          {
            "min": "172",
            "max": "176",
            "value": "1960"
          },
          {
            "min": "177",
            "max": "180",
            "value": "1970"
          },
          {
            "min": "181",
            "max": "185",
            "value": "1980"
          },
          {
            "min": "186",
            "max": "190",
            "value": "1990"
          },
          {
            "min": "191",
            "max": "195",
            "value": "2000"
          },
          {
            "min": "196",
            "max": "200",
            "value": "2010"
          },
          {
            "min": "201",
            "max": "206",
            "value": "2020"
          },
          {
            "min": "207",
            "max": "211",
            "value": "2030"
          },
          {
            "min": "212",
            "max": "217",
            "value": "2040"
          },
          {
            "min": "218",
            "max": "223",
            "value": "2050"
          },
          {
            "min": "224",
            "max": "229",
            "value": "2060"
          },
          {
            "min": "230",
            "max": "235",
            "value": "2070"
          },
          {
            "min": "236",
            "max": "241",
            "value": "2080"
          },
          {
            "min": "242",
            "max": "247",
            "value": "2090"
          },
          {
            "min": "248",
            "max": "254",
            "value": "2100"
          },
          {
            "min": "255",
            "max": "261",
            "value": "2110"
          },
          {
            "min": "262",
            "max": "268",
            "value": "2120"
          },
          {
            "min": "269",
            "max": "275",
            "value": "2130"
          },
          {
            "min": "276",
            "max": "282",
            "value": "2140"
          },
          {
            "min": "283",
            "max": "290",
            "value": "2150"
          },
          {
            "min": "291",
            "max": "298",
            "value": "2160"
          },
          {
            "min": "299",
            "max": "306",
            "value": "2170"
          },
          {
            "min": "307",
            "max": "314",
            "value": "2180"
          },
          {
            "min": "315",
            "max": "322",
            "value": "2190"
          },
          {
            "min": "323",
            "max": "331",
            "value": "2200"
          },
          {
            "min": "332",
            "max": "340",
            "value": "2210"
          },
          {
            "min": "341",
            "max": "349",
            "value": "2220"
          },
          {
            "min": "350",
            "max": "358",
            "value": "2230"
          },
          {
            "min": "359",
            "max": "367",
            "value": "2240"
          },
          {
            "min": "368",
            "max": "377",
            "value": "2250"
          },
          {
            "min": "378",
            "max": "387",
            "value": "2260"
          },
          {
            "min": "388",
            "max": "398",
            "value": "2270"
          },
          {
            "min": "399",
            "max": "408",
            "value": "2280"
          },
          {
            "min": "409",
            "max": "419",
            "value": "2290"
          },
          {
            "min": "420",
            "max": "430",
            "value": "2300"
          },
          {
            "min": "431",
            "max": "442",
            "value": "2310"
          },
          {
            "min": "443",
            "max": "454",
            "value": "2320"
          },
          {
            "min": "455",
            "max": "466",
            "value": "2330"
          },
          {
            "min": "467",
            "max": "478",
            "value": "2340"
          },
          {
            "min": "479",
            "max": "491",
            "value": "2350"
          },
          {
            "min": "492",
            "max": "504",
            "value": "2360"
          },
          {
            "min": "505",
            "max": "518",
            "value": "2370"
          },
          {
            "min": "519",
            "max": "531",
            "value": "2380"
          },
          {
            "min": "532",
            "max": "546",
            "value": "2390"
          },
          {
            "min": "547",
            "max": "560",
            "value": "2400"
          },
          {
            "min": "561",
            "max": "575",
            "value": "2410"
          },
          {
            "min": "576",
            "max": "590",
            "value": "2420"
          },
          {
            "min": "591",
            "max": "606",
            "value": "2430"
          },
          {
            "min": "607",
            "max": "622",
            "value": "2440"
          },
          {
            "min": "623",
            "max": "639",
            "value": "2450"
          },
          {
            "min": "640",
            "max": "656",
            "value": "2460"
          },
          {
            "min": "657",
            "max": "673",
            "value": "2470"
          },
          {
            "min": "674",
            "max": "691",
            "value": "2480"
          },
          {
            "min": "692",
            "max": "710",
            "value": "2490"
          },
          {
            "min": "711",
            "max": "729",
            "value": "2500"
          },
          {
            "min": "730",
            "max": "748",
            "value": "2510"
          },
          {
            "min": "749",
            "max": "768",
            "value": "2520"
          },
          {
            "min": "769",
            "max": "789",
            "value": "2530"
          },
          {
            "min": "790",
            "max": "810",
            "value": "2540"
          },
          {
            "min": "811",
            "max": "831",
            "value": "2550"
          },
          {
            "min": "832",
            "max": "854",
            "value": "2560"
          },
          {
            "min": "855",
            "max": "876",
            "value": "2570"
          },
          {
            "min": "877",
            "max": "900",
            "value": "2580"
          },
          {
            "min": "901",
            "max": "924",
            "value": "2590"
          },
          {
            "min": "925",
            "max": "948",
            "value": "2600"
          },
          {
            "min": "949",
            "max": "974",
            "value": "2610"
          },
          {
            "min": "975",
            "max": "1000",
            "value": "2620"
          },
          {
            "min": "1001",
            "max": "1026",
            "value": "2630"
          },
          {
            "min": "1027",
            "max": "1054",
            "value": "2640"
          },
          {
            "min": "1055",
            "max": "1082",
            "value": "2650"
          },
          {
            "min": "1083",
            "max": "1111",
            "value": "2660"
          },
          {
            "min": "1112",
            "max": "1140",
            "value": "2670"
          },
          {
            "min": "1141",
            "max": "1171",
            "value": "2680"
          },
          {
            "min": "1172",
            "max": "1202",
            "value": "2690"
          },
          {
            "min": "1203",
            "max": "1234",
            "value": "2700"
          },
          {
            "min": "1235",
            "max": "1267",
            "value": "2710"
          },
          {
            "min": "1268",
            "max": "1301",
            "value": "2720"
          },
          {
            "min": "1302",
            "max": "1335",
            "value": "2730"
          },
          {
            "min": "1336",
            "max": "1371",
            "value": "2740"
          },
          {
            "min": "1372",
            "max": "1408",
            "value": "2750"
          },
          {
            "min": "1409",
            "max": "1445",
            "value": "2760"
          },
          {
            "min": "1446",
            "max": "1484",
            "value": "2770"
          },
          {
            "min": "1485",
            "max": "1523",
            "value": "2780"
          },
          {
            "min": "1524",
            "max": "1564",
            "value": "2790"
          },
          {
            "min": "1565",
            "max": "1606",
            "value": "2800"
          },
          {
            "min": "1607",
            "max": "1648",
            "value": "2810"
          },
          {
            "min": "1649",
            "max": "1692",
            "value": "2820"
          },
          {
            "min": "1693",
            "max": "1738",
            "value": "2830"
          },
          {
            "min": "1739",
            "max": "1784",
            "value": "2840"
          },
          {
            "min": "1785",
            "max": "1831",
            "value": "2850"
          },
          {
            "min": "1832",
            "max": "1880",
            "value": "2860"
          },
          {
            "min": "1881",
            "max": "1930",
            "value": "2870"
          },
          {
            "min": "1931",
            "max": "1982",
            "value": "2880"
          },
          {
            "min": "1983",
            "max": "2035",
            "value": "2890"
          },
          {
            "min": "2036",
            "max": "2089",
            "value": "2900"
          },
          {
            "min": "2090",
            "max": "2145",
            "value": "2910"
          },
          {
            "min": "2146",
            "max": "2202",
            "value": "2920"
          },
          {
            "min": "2203",
            "max": "2261",
            "value": "2930"
          },
          {
            "min": "2262",
            "max": "2321",
            "value": "2940"
          },
          {
            "min": "2322",
            "max": "2383",
            "value": "2950"
          },
          {
            "min": "2384",
            "max": "2447",
            "value": "2960"
          },
          {
            "min": "2448",
            "max": "2512",
            "value": "2970"
          },
          {
            "min": "2513",
            "max": "2579",
            "value": "2980"
          },
          {
            "min": "2580",
            "max": "2648",
            "value": "2990"
          },
          {
            "min": "2649",
            "max": "2718",
            "value": "3000"
          },
          {
            "min": "2719",
            "max": "2791",
            "value": "3010"
          },
          {
            "min": "2792",
            "max": "2865",
            "value": "3020"
          },
          {
            "min": "2866",
            "max": "2941",
            "value": "3030"
          },
          {
            "min": "2942",
            "max": "3020",
            "value": "3040"
          },
          {
            "min": "3021",
            "max": "3100",
            "value": "3050"
          },
          {
            "min": "3101",
            "max": "3183",
            "value": "3060"
          },
          {
            "min": "3184",
            "max": "3268",
            "value": "3070"
          },
          {
            "min": "3269",
            "max": "3355",
            "value": "3080"
          },
          {
            "min": "3356",
            "max": "3445",
            "value": "3090"
          },
          {
            "min": "3446",
            "max": "3537",
            "value": "3100"
          },
          {
            "min": "3538",
            "max": "3631",
            "value": "3110"
          },
          {
            "min": "3632",
            "max": "3728",
            "value": "3120"
          },
          {
            "min": "3729",
            "max": "3827",
            "value": "3130"
          },
          {
            "min": "3828",
            "max": "3929",
            "value": "3140"
          },
          {
            "min": "3930",
            "max": "4034",
            "value": "3150"
          },
          {
            "min": "4035",
            "max": "4142",
            "value": "3160"
          },
          {
            "min": "4143",
            "max": "4252",
            "value": "3170"
          },
          {
            "min": "4253",
            "max": "4365",
            "value": "3180"
          },
          {
            "min": "4366",
            "max": "4482",
            "value": "3190"
          },
          {
            "min": "4483",
            "max": "4601",
            "value": "3200"
          },
          {
            "min": "4602",
            "max": "4724",
            "value": "3210"
          },
          {
            "min": "4725",
            "max": "4850",
            "value": "3220"
          },
          {
            "min": "4851",
            "max": "4979",
            "value": "3230"
          },
          {
            "min": "4980",
            "max": "5112",
            "value": "3240"
          },
          {
            "min": "5113",
            "max": "5248",
            "value": "3250"
          },
          {
            "min": "5249",
            "max": "5388",
            "value": "3260"
          },
          {
            "min": "5389",
            "max": "5532",
            "value": "3270"
          },
          {
            "min": "5533",
            "max": "5680",
            "value": "3280"
          },
          {
            "min": "5681",
            "max": "5831",
            "value": "3290"
          },
          {
            "min": "5832",
            "max": "5987",
            "value": "3300"
          },
          {
            "min": "5988",
            "max": "6146",
            "value": "3310"
          },
          {
            "min": "6147",
            "max": "6310",
            "value": "3320"
          },
          {
            "min": "6311",
            "max": "6478",
            "value": "3330"
          },
          {
            "min": "6479",
            "max": "6651",
            "value": "3340"
          },
          {
            "min": "6652",
            "max": "6829",
            "value": "3350"
          },
          {
            "min": "6830",
            "max": "7011",
            "value": "3360"
          },
          {
            "min": "7012",
            "max": "7198",
            "value": "3370"
          },
          {
            "min": "7199",
            "max": "7390",
            "value": "3380"
          },
          {
            "min": "7391",
            "max": "7587",
            "value": "3390"
          },
          {
            "min": "7588",
            "max": "7789",
            "value": "3400"
          },
          {
            "min": "7790",
            "max": "7997",
            "value": "3410"
          },
          {
            "min": "7998",
            "max": "8210",
            "value": "3420"
          },
          {
            "min": "8211",
            "max": "8429",
            "value": "3430"
          },
          {
            "min": "8430",
            "max": "8654",
            "value": "3440"
          },
          {
            "min": "8655",
            "max": "8884",
            "value": "3450"
          },
          {
            "min": "8885",
            "max": "9121",
            "value": "3460"
          },
          {
            "min": "9122",
            "max": "9365",
            "value": "3470"
          },
          {
            "min": "9366",
            "max": "9614",
            "value": "3480"
          },
          {
            "min": "9615",
            "max": "9871",
            "value": "3490"
          },
          {
            "min": "9872",
            "max": "10134",
            "value": "3500"
          },
          {
            "min": "10135",
            "max": "10404",
            "value": "3510"
          },
          {
            "min": "10405",
            "max": "10682",
            "value": "3520"
          },
          {
            "min": "10683",
            "max": "10966",
            "value": "3530"
          },
          {
            "min": "10967",
            "max": "11259",
            "value": "3540"
          },
          {
            "min": "11260",
            "max": "11559",
            "value": "3550"
          },
          {
            "min": "11560",
            "max": "11867",
            "value": "3560"
          },
          {
            "min": "11868",
            "max": "12184",
            "value": "3570"
          },
          {
            "min": "12185",
            "max": "12509",
            "value": "3580"
          },
          {
            "min": "12510",
            "max": "12842",
            "value": "3590"
          },
          {
            "min": "12843",
            "max": "13185",
            "value": "3600"
          },
          {
            "min": "13186",
            "max": "13536",
            "value": "3610"
          },
          {
            "min": "13537",
            "max": "13897",
            "value": "3620"
          },
          {
            "min": "13898",
            "max": "14268",
            "value": "3630"
          },
          {
            "min": "14269",
            "max": "14648",
            "value": "3640"
          },
          {
            "min": "14649",
            "max": "15039",
            "value": "3650"
          },
          {
            "min": "15040",
            "max": "15440",
            "value": "3660"
          },
          {
            "min": "15441",
            "max": "15852",
            "value": "3670"
          },
          {
            "min": "15853",
            "max": "16274",
            "value": "3680"
          },
          {
            "min": "16275",
            "max": "16708",
            "value": "3690"
          },
          {
            "min": "16709",
            "max": "17154",
            "value": "3700"
          },
          {
            "min": "17155",
            "max": "17611",
            "value": "3710"
          },
          {
            "min": "17612",
            "max": "18081",
            "value": "3720"
          },
          {
            "min": "18082",
            "max": "18563",
            "value": "3730"
          },
          {
            "min": "18564",
            "max": "19058",
            "value": "3740"
          },
          {
            "min": "19059",
            "max": "19566",
            "value": "3750"
          },
          {
            "min": "19567",
            "max": "20088",
            "value": "3760"
          },
          {
            "min": "20089",
            "max": "20623",
            "value": "3770"
          },
          {
            "min": "20624",
            "max": "21173",
            "value": "3780"
          },
          {
            "min": "21174",
            "max": "21738",
            "value": "3790"
          },
          {
            "min": "21739",
            "max": "22318",
            "value": "3800"
          },
          {
            "min": "22319",
            "max": "22913",
            "value": "3810"
          },
          {
            "min": "22914",
            "max": "23524",
            "value": "3820"
          },
          {
            "min": "23525",
            "max": "24151",
            "value": "3830"
          },
          {
            "min": "24152",
            "max": "24795",
            "value": "3840"
          },
          {
            "min": "24796",
            "max": "25456",
            "value": "3850"
          },
          {
            "min": "25457",
            "max": "26135",
            "value": "3860"
          },
          {
            "min": "26136",
            "max": "26832",
            "value": "3870"
          },
          {
            "min": "26833",
            "max": "27547",
            "value": "3880"
          },
          {
            "min": "27548",
            "max": "28282",
            "value": "3890"
          },
          {
            "min": "28283",
            "max": "29036",
            "value": "3900"
          },
          {
            "min": "29037",
            "max": "29810",
            "value": "3910"
          },
          {
            "min": "29811",
            "max": "30605",
            "value": "3920"
          },
          {
            "min": "30606",
            "max": "31421",
            "value": "3930"
          },
          {
            "min": "31422",
            "max": "32259",
            "value": "3940"
          },
          {
            "min": "32260",
            "max": "33120",
            "value": "3950"
          },
          {
            "min": "33121",
            "max": "34003",
            "value": "3960"
          },
          {
            "min": "34004",
            "max": "34909",
            "value": "3970"
          },
          {
            "min": "34910",
            "max": "35840",
            "value": "3980"
          },
          {
            "min": "35841",
            "max": "36796",
            "value": "3990"
          },
          {
            "min": "36797",
            "max": "37777",
            "value": "4000"
          },
          {
            "min": "37778",
            "max": "38785",
            "value": "4010"
          },
          {
            "min": "38786",
            "max": "39819",
            "value": "4020"
          },
          {
            "min": "39820",
            "max": "40881",
            "value": "4030"
          },
          {
            "min": "40882",
            "max": "41971",
            "value": "4040"
          },
          {
            "min": "41972",
            "max": "43090",
            "value": "4050"
          },
          {
            "min": "43091",
            "max": "44239",
            "value": "4060"
          },
          {
            "min": "44240",
            "max": "45418",
            "value": "4070"
          },
          {
            "min": "45419",
            "max": "46630",
            "value": "4080"
          },
          {
            "min": "46631",
            "max": "47873",
            "value": "4090"
          },
          {
            "min": "47874",
            "max": "49149",
            "value": "4100"
          },
          {
            "min": "49150",
            "max": "50460",
            "value": "4110"
          },
          {
            "min": "50461",
            "max": "51806",
            "value": "4120"
          },
          {
            "min": "51807",
            "max": "53187",
            "value": "4130"
          },
          {
            "min": "53188",
            "max": "54605",
            "value": "4140"
          },
          {
            "min": "54606",
            "max": "56061",
            "value": "4150"
          },
          {
            "min": "56062",
            "max": "57556",
            "value": "4160"
          },
          {
            "min": "57557",
            "max": "59091",
            "value": "4170"
          },
          {
            "min": "59092",
            "max": "60667",
            "value": "4180"
          },
          {
            "min": "60668",
            "max": "62284",
            "value": "4190"
          },
          {
            "min": "62285",
            "max": "63945",
            "value": "4200"
          },
          {
            "min": "63946",
            "max": "65650",
            "value": "4210"
          },
          {
            "min": "65651",
            "max": "67401",
            "value": "4220"
          },
          {
            "min": "67402",
            "max": "69198",
            "value": "4230"
          },
          {
            "min": "69199",
            "max": "71043",
            "value": "4240"
          },
          {
            "min": "71044",
            "max": "72938",
            "value": "4250"
          },
          {
            "min": "72939",
            "max": "74883",
            "value": "4260"
          },
          {
            "min": "74884",
            "max": "76879",
            "value": "4270"
          },
          {
            "min": "76880",
            "max": "78929",
            "value": "4280"
          },
          {
            "min": "78930",
            "max": "81034",
            "value": "4290"
          },
          {
            "min": "81035",
            "max": "83195",
            "value": "4300"
          },
          {
            "min": "83196",
            "max": "85413",
            "value": "4310"
          },
          {
            "min": "85414",
            "max": "87691",
            "value": "4320"
          },
          {
            "min": "87692",
            "max": "90029",
            "value": "4330"
          },
          {
            "min": "90030",
            "max": "92430",
            "value": "4340"
          },
          {
            "min": "92431",
            "max": "94895",
            "value": "4350"
          },
          {
            "min": "94896",
            "max": "97425",
            "value": "4360"
          },
          {
            "min": "97426",
            "max": "100023",
            "value": "4370"
          },
          {
            "min": "100024",
            "max": "102690",
            "value": "4380"
          },
          {
            "min": "102691",
            "max": "105428",
            "value": "4390"
          },
          {
            "min": "105429",
            "max": "108239",
            "value": "4400"
          },
          {
            "min": "108240",
            "max": "111126",
            "value": "4410"
          },
          {
            "min": "111127",
            "max": "114089",
            "value": "4420"
          },
          {
            "min": "114090",
            "max": "117131",
            "value": "4430"
          },
          {
            "min": "117132",
            "max": "120254",
            "value": "4440"
          },
          {
            "min": "120255",
            "max": "123461",
            "value": "4450"
          },
          {
            "min": "123462",
            "max": "126753",
            "value": "4460"
          },
          {
            "min": "126754",
            "max": "130133",
            "value": "4470"
          },
          {
            "min": "130134",
            "max": "133603",
            "value": "4480"
          },
          {
            "min": "133604",
            "max": "137166",
            "value": "4490"
          },
          {
            "min": "137167",
            "max": "140823",
            "value": "4500"
          },
          {
            "min": "140824",
            "max": "144578",
            "value": "4510"
          },
          {
            "min": "144579",
            "max": "148433",
            "value": "4520"
          },
          {
            "min": "148434",
            "max": "152391",
            "value": "4530"
          },
          {
            "min": "152392",
            "max": "156455",
            "value": "4540"
          },
          {
            "min": "156456",
            "max": "160627",
            "value": "4550"
          },
          {
            "min": "160628",
            "max": "164910",
            "value": "4560"
          },
          {
            "min": "164911",
            "max": "169307",
            "value": "4570"
          },
          {
            "min": "169308",
            "max": "173822",
            "value": "4580"
          },
          {
            "min": "173823",
            "max": "178457",
            "value": "4590"
          },
          {
            "min": "178458",
            "max": "183215",
            "value": "4600"
          },
          {
            "min": "183216",
            "max": "188101",
            "value": "4610"
          },
          {
            "min": "188102",
            "max": "193117",
            "value": "4620"
          },
          {
            "min": "193118",
            "max": "198266",
            "value": "4630"
          },
          {
            "min": "198267",
            "max": "203553",
            "value": "4640"
          },
          {
            "min": "203554",
            "max": "208981",
            "value": "4650"
          },
          {
            "min": "208982",
            "max": "214553",
            "value": "4660"
          },
          {
            "min": "214554",
            "max": "220274",
            "value": "4670"
          },
          {
            "min": "220275",
            "max": "226148",
            "value": "4680"
          },
          {
            "min": "226149",
            "max": "232178",
            "value": "4690"
          },
          {
            "min": "232179",
            "max": "238369",
            "value": "4700"
          },
          {
            "min": "238370",
            "max": "244726",
            "value": "4710"
          },
          {
            "min": "244727",
            "max": "251251",
            "value": "4720"
          },
          {
            "min": "251252",
            "max": "257951",
            "value": "4730"
          },
          {
            "min": "257952",
            "max": "264829",
            "value": "4740"
          },
          {
            "min": "264830",
            "max": "271891",
            "value": "4750"
          },
          {
            "min": "271892",
            "max": "279141",
            "value": "4760"
          },
          {
            "min": "279142",
            "max": "286584",
            "value": "4770"
          },
          {
            "min": "286585",
            "max": "294226",
            "value": "4780"
          },
          {
            "min": "294227",
            "max": "302072",
            "value": "4790"
          },
          {
            "min": "302073",
            "max": "310126",
            "value": "4800"
          },
          {
            "min": "310127",
            "max": "318396",
            "value": "4810"
          },
          {
            "min": "318397",
            "max": "326886",
            "value": "4820"
          },
          {
            "min": "326887",
            "max": "335603",
            "value": "4830"
          },
          {
            "min": "335604",
            "max": "344551",
            "value": "4840"
          },
          {
            "min": "344552",
            "max": "353739",
            "value": "4850"
          },
          {
            "min": "353740",
            "max": "363171",
            "value": "4860"
          },
          {
            "min": "363172",
            "max": "372855",
            "value": "4870"
          },
          {
            "min": "372856",
            "max": "382798",
            "value": "4880"
          },
          {
            "min": "382799",
            "max": "393005",
            "value": "4890"
          },
          {
            "min": "393006",
            "max": "403485",
            "value": "4900"
          },
          {
            "min": "403486",
            "max": "414244",
            "value": "4910"
          },
          {
            "min": "414245",
            "max": "425289",
            "value": "4920"
          },
          {
            "min": "425290",
            "max": "436630",
            "value": "4930"
          },
          {
            "min": "436631",
            "max": "448273",
            "value": "4940"
          },
          {
            "min": "448274",
            "max": "460226",
            "value": "4950"
          },
          {
            "min": "460227",
            "max": "472498",
            "value": "4960"
          },
          {
            "min": "472499",
            "max": "485097",
            "value": "4970"
          },
          {
            "min": "485098",
            "max": "498032",
            "value": "4980"
          },
          {
            "min": "498033",
            "max": "511312",
            "value": "4990"
          },
          {
            "min": "511313",
            "max": "524947",
            "value": "5000"
          },
          {
            "min": "524948",
            "max": "538944",
            "value": "5010"
          },
          {
            "min": "538945",
            "max": "553315",
            "value": "5020"
          },
          {
            "min": "553316",
            "max": "568070",
            "value": "5030"
          },
          {
            "min": "568071",
            "max": "583217",
            "value": "5040"
          },
          {
            "min": "583218",
            "max": "598769",
            "value": "5050"
          },
          {
            "min": "598770",
            "max": "614735",
            "value": "5060"
          },
          {
            "min": "614736",
            "max": "631127",
            "value": "5070"
          },
          {
            "min": "631128",
            "max": "647956",
            "value": "5080"
          },
          {
            "min": "647957",
            "max": "665234",
            "value": "5090"
          },
          {
            "min": "665235",
            "max": "682972",
            "value": "5100"
          },
          {
            "min": "682973",
            "max": "701184",
            "value": "5110"
          },
          {
            "min": "701185",
            "max": "719881",
            "value": "5120"
          },
          {
            "min": "719882",
            "max": "739077",
            "value": "5130"
          },
          {
            "min": "739078",
            "max": "758784",
            "value": "5140"
          },
          {
            "min": "758785",
            "max": "779018",
            "value": "5150"
          },
          {
            "min": "779019",
            "max": "799790",
            "value": "5160"
          },
          {
            "min": "799791",
            "max": "821117",
            "value": "5170"
          },
          {
            "min": "821118",
            "max": "843012",
            "value": "5180"
          },
          {
            "min": "843013",
            "max": "865491",
            "value": "5190"
          },
          {
            "min": "865492",
            "max": "888569",
            "value": "5200"
          },
          {
            "min": "888570",
            "max": "912263",
            "value": "5210"
          },
          {
            "min": "912264",
            "max": "936589",
            "value": "5220"
          },
          {
            "min": "936590",
            "max": "961563",
            "value": "5230"
          },
          {
            "min": "961564",
            "max": "987203",
            "value": "5240"
          },
          {
            "min": "987204",
            "max": "1013527",
            "value": "5250"
          },
          {
            "min": "1013528",
            "max": "1040553",
            "value": "5260"
          },
          {
            "min": "1040554",
            "max": "1068299",
            "value": "5270"
          },
          {
            "min": "1068300",
            "max": "1096786",
            "value": "5280"
          },
          {
            "min": "1096787",
            "max": "1126032",
            "value": "5290"
          },
          {
            "min": "1126033",
            "max": "1156057",
            "value": "5300"
          },
          {
            "min": "1156058",
            "max": "1186884",
            "value": "5310"
          },
          {
            "min": "1186885",
            "max": "1218532",
            "value": "5320"
          },
          {
            "min": "1218533",
            "max": "1251024",
            "value": "5330"
          },
          {
            "min": "1251025",
            "max": "1284383",
            "value": "5340"
          },
          {
            "min": "1284384",
            "max": "1318631",
            "value": "5350"
          },
          {
            "min": "1318632",
            "max": "1353793",
            "value": "5360"
          },
          {
            "min": "1353794",
            "max": "1389892",
            "value": "5370"
          },
          {
            "min": "1389893",
            "max": "1426953",
            "value": "5380"
          },
          {
            "min": "1426954",
            "max": "1465003",
            "value": "5390"
          },
          {
            "min": "1465004",
            "max": "1504068",
            "value": "5400"
          },
          {
            "min": "1504069",
            "max": "1544174",
            "value": "5410"
          },
          {
            "min": "1544175",
            "max": "1585350",
            "value": "5420"
          },
          {
            "min": "1585351",
            "max": "1627623",
            "value": "5430"
          },
          {
            "min": "1627624",
            "max": "1671024",
            "value": "5440"
          },
          {
            "min": "1671025",
            "max": "1715582",
            "value": "5450"
          },
          {
            "min": "1715583",
            "max": "1761328",
            "value": "5460"
          },
          {
            "min": "1761329",
            "max": "1808294",
            "value": "5470"
          },
          {
            "min": "1808295",
            "max": "1856512",
            "value": "5480"
          },
          {
            "min": "1856513",
            "max": "1906017",
            "value": "5490"
          },
          {
            "min": "1906018",
            "max": "1956841",
            "value": "5500"
          },
          {
            "min": "1956842",
            "max": "2009020",
            "value": "5510"
          },
          {
            "min": "2009021",
            "max": "2062591",
            "value": "5520"
          },
          {
            "min": "2062592",
            "max": "2117590",
            "value": "5530"
          },
          {
            "min": "2117591",
            "max": "2174056",
            "value": "5540"
          },
          {
            "min": "2174057",
            "max": "2232027",
            "value": "5550"
          },
          {
            "min": "2232028",
            "max": "2291545",
            "value": "5560"
          },
          {
            "min": "2291546",
            "max": "2352649",
            "value": "5570"
          },
          {
            "min": "2352650",
            "max": "2415382",
            "value": "5580"
          },
          {
            "min": "2415383",
            "max": "2479789",
            "value": "5590"
          },
          {
            "min": "2479790",
            "max": "2545913",
            "value": "5600"
          },
          {
            "min": "2545914",
            "max": "2613800",
            "value": "5610"
          },
          {
            "min": "2613801",
            "max": "2683497",
            "value": "5620"
          },
          {
            "min": "2683498",
            "max": "2755053",
            "value": "5630"
          },
          {
            "min": "2755054",
            "max": "2828517",
            "value": "5640"
          },
          {
            "min": "2828518",
            "max": "2903939",
            "value": "5650"
          },
          {
            "min": "2903940",
            "max": "2981373",
            "value": "5660"
          },
          {
            "min": "2981374",
            "max": "3060872",
            "value": "5670"
          },
          {
            "min": "3060873",
            "max": "3142490",
            "value": "5680"
          },
          {
            "min": "3142491",
            "max": "3226285",
            "value": "5690"
          },
          {
            "min": "3226286",
            "max": "3312314",
            "value": "5700"
          },
          {
            "min": "3312315",
            "max": "3400638",
            "value": "5710"
          },
          {
            "min": "3400639",
            "max": "3491316",
            "value": "5720"
          },
          {
            "min": "3491317",
            "max": "3584412",
            "value": "5730"
          },
          {
            "min": "3584413",
            "max": "3679991",
            "value": "5740"
          },
          {
            "min": "3679992",
            "max": "3778119",
            "value": "5750"
          },
          {
            "min": "3778120",
            "max": "3878863",
            "value": "5760"
          },
          {
            "min": "3878864",
            "max": "3982293",
            "value": "5770"
          },
          {
            "min": "3982294",
            "max": "4088481",
            "value": "5780"
          },
          {
            "min": "4088482",
            "max": "4197501",
            "value": "5790"
          },
          {
            "min": "4197502",
            "max": "4309428",
            "value": "5800"
          },
          {
            "min": "4309429",
            "max": "4424339",
            "value": "5810"
          },
          {
            "min": "4424340",
            "max": "4542315",
            "value": "5820"
          },
          {
            "min": "4542316",
            "max": "4663436",
            "value": "5830"
          },
          {
            "min": "4663437",
            "max": "4787787",
            "value": "5840"
          },
          {
            "min": "4787788",
            "max": "4915454",
            "value": "5850"
          },
          {
            "min": "4915455",
            "max": "5046525",
            "value": "5860"
          },
          {
            "min": "5046526",
            "max": "5181091",
            "value": "5870"
          },
          {
            "min": "5181092",
            "max": "5319245",
            "value": "5880"
          },
          {
            "min": "5319246",
            "max": "5461084",
            "value": "5890"
          },
          {
            "min": "5461085",
            "max": "5606704",
            "value": "5900"
          },
          {
            "min": "5606705",
            "max": "5756207",
            "value": "5910"
          },
          {
            "min": "5756208",
            "max": "5909697",
            "value": "5920"
          },
          {
            "min": "5909698",
            "max": "5999994",
            "value": "5930"
          }
        ],
        "hospitality": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "220"
          },
          {
            "min": "3",
            "max": "3",
            "value": "350"
          },
          {
            "min": "4",
            "max": "4",
            "value": "440"
          },
          {
            "min": "5",
            "max": "5",
            "value": "520"
          },
          {
            "min": "6",
            "max": "6",
            "value": "570"
          },
          {
            "min": "7",
            "max": "7",
            "value": "620"
          },
          {
            "min": "8",
            "max": "8",
            "value": "670"
          },
          {
            "min": "9",
            "max": "9",
            "value": "700"
          },
          {
            "min": "10",
            "max": "10",
            "value": "740"
          },
          {
            "min": "11",
            "max": "11",
            "value": "770"
          },
          {
            "min": "12",
            "max": "12",
            "value": "800"
          },
          {
            "min": "13",
            "max": "13",
            "value": "820"
          },
          {
            "min": "14",
            "max": "14",
            "value": "840"
          },
          {
            "min": "15",
            "max": "15",
            "value": "870"
          },
          {
            "min": "16",
            "max": "16",
            "value": "890"
          },
          {
            "min": "17",
            "max": "17",
            "value": "910"
          },
          {
            "min": "18",
            "max": "18",
            "value": "920"
          },
          {
            "min": "19",
            "max": "19",
            "value": "940"
          },
          {
            "min": "20",
            "max": "20",
            "value": "960"
          },
          {
            "min": "21",
            "max": "21",
            "value": "970"
          },
          {
            "min": "22",
            "max": "22",
            "value": "990"
          },
          {
            "min": "23",
            "max": "23",
            "value": "1000"
          },
          {
            "min": "24",
            "max": "24",
            "value": "1020"
          },
          {
            "min": "25",
            "max": "25",
            "value": "1030"
          },
          {
            "min": "26",
            "max": "26",
            "value": "1040"
          },
          {
            "min": "27",
            "max": "27",
            "value": "1050"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1070"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1080"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1090"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1100"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1110"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1120"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1130"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1140"
          },
          {
            "min": "36",
            "max": "36",
            "value": "1150"
          },
          {
            "min": "37",
            "max": "38",
            "value": "1160"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1170"
          },
          {
            "min": "40",
            "max": "40",
            "value": "1180"
          },
          {
            "min": "41",
            "max": "41",
            "value": "1190"
          },
          {
            "min": "42",
            "max": "43",
            "value": "1200"
          },
          {
            "min": "44",
            "max": "44",
            "value": "1210"
          },
          {
            "min": "45",
            "max": "45",
            "value": "1220"
          },
          {
            "min": "46",
            "max": "47",
            "value": "1230"
          },
          {
            "min": "48",
            "max": "48",
            "value": "1240"
          },
          {
            "min": "49",
            "max": "50",
            "value": "1250"
          },
          {
            "min": "51",
            "max": "52",
            "value": "1260"
          },
          {
            "min": "53",
            "max": "53",
            "value": "1270"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1280"
          },
          {
            "min": "56",
            "max": "57",
            "value": "1290"
          },
          {
            "min": "58",
            "max": "59",
            "value": "1300"
          },
          {
            "min": "60",
            "max": "60",
            "value": "1310"
          },
          {
            "min": "61",
            "max": "62",
            "value": "1320"
          },
          {
            "min": "63",
            "max": "64",
            "value": "1330"
          },
          {
            "min": "65",
            "max": "66",
            "value": "1340"
          },
          {
            "min": "67",
            "max": "69",
            "value": "1350"
          },
          {
            "min": "70",
            "max": "71",
            "value": "1360"
          },
          {
            "min": "72",
            "max": "73",
            "value": "1370"
          },
          {
            "min": "74",
            "max": "75",
            "value": "1380"
          },
          {
            "min": "76",
            "max": "78",
            "value": "1390"
          },
          {
            "min": "79",
            "max": "80",
            "value": "1400"
          },
          {
            "min": "81",
            "max": "83",
            "value": "1410"
          },
          {
            "min": "84",
            "max": "85",
            "value": "1420"
          },
          {
            "min": "86",
            "max": "88",
            "value": "1430"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1440"
          },
          {
            "min": "92",
            "max": "94",
            "value": "1450"
          },
          {
            "min": "95",
            "max": "97",
            "value": "1460"
          },
          {
            "min": "98",
            "max": "100",
            "value": "1470"
          },
          {
            "min": "101",
            "max": "103",
            "value": "1480"
          },
          {
            "min": "104",
            "max": "106",
            "value": "1490"
          },
          {
            "min": "107",
            "max": "110",
            "value": "1500"
          },
          {
            "min": "111",
            "max": "113",
            "value": "1510"
          },
          {
            "min": "114",
            "max": "117",
            "value": "1520"
          },
          {
            "min": "118",
            "max": "121",
            "value": "1530"
          },
          {
            "min": "122",
            "max": "124",
            "value": "1540"
          },
          {
            "min": "125",
            "max": "128",
            "value": "1550"
          },
          {
            "min": "129",
            "max": "133",
            "value": "1560"
          },
          {
            "min": "134",
            "max": "137",
            "value": "1570"
          },
          {
            "min": "138",
            "max": "141",
            "value": "1580"
          },
          {
            "min": "142",
            "max": "146",
            "value": "1590"
          },
          {
            "min": "147",
            "max": "150",
            "value": "1600"
          },
          {
            "min": "151",
            "max": "155",
            "value": "1610"
          },
          {
            "min": "156",
            "max": "160",
            "value": "1620"
          },
          {
            "min": "161",
            "max": "165",
            "value": "1630"
          },
          {
            "min": "166",
            "max": "170",
            "value": "1640"
          },
          {
            "min": "171",
            "max": "176",
            "value": "1650"
          },
          {
            "min": "177",
            "max": "181",
            "value": "1660"
          },
          {
            "min": "182",
            "max": "187",
            "value": "1670"
          },
          {
            "min": "188",
            "max": "193",
            "value": "1680"
          },
          {
            "min": "194",
            "max": "199",
            "value": "1690"
          },
          {
            "min": "200",
            "max": "206",
            "value": "1700"
          },
          {
            "min": "207",
            "max": "212",
            "value": "1710"
          },
          {
            "min": "213",
            "max": "219",
            "value": "1720"
          },
          {
            "min": "220",
            "max": "226",
            "value": "1730"
          },
          {
            "min": "227",
            "max": "233",
            "value": "1740"
          },
          {
            "min": "234",
            "max": "240",
            "value": "1750"
          },
          {
            "min": "241",
            "max": "248",
            "value": "1760"
          },
          {
            "min": "249",
            "max": "256",
            "value": "1770"
          },
          {
            "min": "257",
            "max": "264",
            "value": "1780"
          },
          {
            "min": "265",
            "max": "272",
            "value": "1790"
          },
          {
            "min": "273",
            "max": "281",
            "value": "1800"
          },
          {
            "min": "282",
            "max": "290",
            "value": "1810"
          },
          {
            "min": "291",
            "max": "299",
            "value": "1820"
          },
          {
            "min": "300",
            "max": "309",
            "value": "1830"
          },
          {
            "min": "310",
            "max": "319",
            "value": "1840"
          },
          {
            "min": "320",
            "max": "329",
            "value": "1850"
          },
          {
            "min": "330",
            "max": "339",
            "value": "1860"
          },
          {
            "min": "340",
            "max": "350",
            "value": "1870"
          },
          {
            "min": "351",
            "max": "361",
            "value": "1880"
          },
          {
            "min": "362",
            "max": "373",
            "value": "1890"
          },
          {
            "min": "374",
            "max": "384",
            "value": "1900"
          },
          {
            "min": "385",
            "max": "397",
            "value": "1910"
          },
          {
            "min": "398",
            "max": "409",
            "value": "1920"
          },
          {
            "min": "410",
            "max": "422",
            "value": "1930"
          },
          {
            "min": "423",
            "max": "436",
            "value": "1940"
          },
          {
            "min": "437",
            "max": "450",
            "value": "1950"
          },
          {
            "min": "451",
            "max": "464",
            "value": "1960"
          },
          {
            "min": "465",
            "max": "479",
            "value": "1970"
          },
          {
            "min": "480",
            "max": "494",
            "value": "1980"
          },
          {
            "min": "495",
            "max": "509",
            "value": "1990"
          },
          {
            "min": "510",
            "max": "526",
            "value": "2000"
          },
          {
            "min": "527",
            "max": "542",
            "value": "2010"
          },
          {
            "min": "543",
            "max": "560",
            "value": "2020"
          },
          {
            "min": "561",
            "max": "577",
            "value": "2030"
          },
          {
            "min": "578",
            "max": "596",
            "value": "2040"
          },
          {
            "min": "597",
            "max": "615",
            "value": "2050"
          },
          {
            "min": "616",
            "max": "634",
            "value": "2060"
          },
          {
            "min": "635",
            "max": "654",
            "value": "2070"
          },
          {
            "min": "655",
            "max": "675",
            "value": "2080"
          },
          {
            "min": "676",
            "max": "697",
            "value": "2090"
          },
          {
            "min": "698",
            "max": "719",
            "value": "2100"
          },
          {
            "min": "720",
            "max": "742",
            "value": "2110"
          },
          {
            "min": "743",
            "max": "765",
            "value": "2120"
          },
          {
            "min": "766",
            "max": "789",
            "value": "2130"
          },
          {
            "min": "790",
            "max": "814",
            "value": "2140"
          },
          {
            "min": "815",
            "max": "840",
            "value": "2150"
          },
          {
            "min": "841",
            "max": "867",
            "value": "2160"
          },
          {
            "min": "868",
            "max": "895",
            "value": "2170"
          },
          {
            "min": "896",
            "max": "923",
            "value": "2180"
          },
          {
            "min": "924",
            "max": "952",
            "value": "2190"
          },
          {
            "min": "953",
            "max": "983",
            "value": "2200"
          },
          {
            "min": "984",
            "max": "1014",
            "value": "2210"
          },
          {
            "min": "1015",
            "max": "1046",
            "value": "2220"
          },
          {
            "min": "1047",
            "max": "1079",
            "value": "2230"
          },
          {
            "min": "1080",
            "max": "1113",
            "value": "2240"
          },
          {
            "min": "1114",
            "max": "1149",
            "value": "2250"
          },
          {
            "min": "1150",
            "max": "1185",
            "value": "2260"
          },
          {
            "min": "1186",
            "max": "1223",
            "value": "2270"
          },
          {
            "min": "1224",
            "max": "1262",
            "value": "2280"
          },
          {
            "min": "1263",
            "max": "1302",
            "value": "2290"
          },
          {
            "min": "1303",
            "max": "1343",
            "value": "2300"
          },
          {
            "min": "1344",
            "max": "1386",
            "value": "2310"
          },
          {
            "min": "1387",
            "max": "1430",
            "value": "2320"
          },
          {
            "min": "1431",
            "max": "1475",
            "value": "2330"
          },
          {
            "min": "1476",
            "max": "1522",
            "value": "2340"
          },
          {
            "min": "1523",
            "max": "1570",
            "value": "2350"
          },
          {
            "min": "1571",
            "max": "1620",
            "value": "2360"
          },
          {
            "min": "1621",
            "max": "1672",
            "value": "2370"
          },
          {
            "min": "1673",
            "max": "1725",
            "value": "2380"
          },
          {
            "min": "1726",
            "max": "1780",
            "value": "2390"
          },
          {
            "min": "1781",
            "max": "1836",
            "value": "2400"
          },
          {
            "min": "1837",
            "max": "1894",
            "value": "2410"
          },
          {
            "min": "1895",
            "max": "1954",
            "value": "2420"
          },
          {
            "min": "1955",
            "max": "2017",
            "value": "2430"
          },
          {
            "min": "2018",
            "max": "2081",
            "value": "2440"
          },
          {
            "min": "2082",
            "max": "2147",
            "value": "2450"
          },
          {
            "min": "2148",
            "max": "2215",
            "value": "2460"
          },
          {
            "min": "2216",
            "max": "2285",
            "value": "2470"
          },
          {
            "min": "2286",
            "max": "2358",
            "value": "2480"
          },
          {
            "min": "2359",
            "max": "2432",
            "value": "2490"
          },
          {
            "min": "2433",
            "max": "2510",
            "value": "2500"
          },
          {
            "min": "2511",
            "max": "2589",
            "value": "2510"
          },
          {
            "min": "2590",
            "max": "2672",
            "value": "2520"
          },
          {
            "min": "2673",
            "max": "2756",
            "value": "2530"
          },
          {
            "min": "2757",
            "max": "2844",
            "value": "2540"
          },
          {
            "min": "2845",
            "max": "2934",
            "value": "2550"
          },
          {
            "min": "2935",
            "max": "3027",
            "value": "2560"
          },
          {
            "min": "3028",
            "max": "3124",
            "value": "2570"
          },
          {
            "min": "3125",
            "max": "3223",
            "value": "2580"
          },
          {
            "min": "3224",
            "max": "3325",
            "value": "2590"
          },
          {
            "min": "3326",
            "max": "3431",
            "value": "2600"
          },
          {
            "min": "3432",
            "max": "3539",
            "value": "2610"
          },
          {
            "min": "3540",
            "max": "3652",
            "value": "2620"
          },
          {
            "min": "3653",
            "max": "3768",
            "value": "2630"
          },
          {
            "min": "3769",
            "max": "3887",
            "value": "2640"
          },
          {
            "min": "3888",
            "max": "4011",
            "value": "2650"
          },
          {
            "min": "4012",
            "max": "4138",
            "value": "2660"
          },
          {
            "min": "4139",
            "max": "4270",
            "value": "2670"
          },
          {
            "min": "4271",
            "max": "4405",
            "value": "2680"
          },
          {
            "min": "4406",
            "max": "4545",
            "value": "2690"
          },
          {
            "min": "4546",
            "max": "4689",
            "value": "2700"
          },
          {
            "min": "4690",
            "max": "4838",
            "value": "2710"
          },
          {
            "min": "4839",
            "max": "4992",
            "value": "2720"
          },
          {
            "min": "4993",
            "max": "5150",
            "value": "2730"
          },
          {
            "min": "5151",
            "max": "5314",
            "value": "2740"
          },
          {
            "min": "5315",
            "max": "5482",
            "value": "2750"
          },
          {
            "min": "5483",
            "max": "5656",
            "value": "2760"
          },
          {
            "min": "5657",
            "max": "5836",
            "value": "2770"
          },
          {
            "min": "5837",
            "max": "6021",
            "value": "2780"
          },
          {
            "min": "6022",
            "max": "6212",
            "value": "2790"
          },
          {
            "min": "6213",
            "max": "6410",
            "value": "2800"
          },
          {
            "min": "6411",
            "max": "6613",
            "value": "2810"
          },
          {
            "min": "6614",
            "max": "6823",
            "value": "2820"
          },
          {
            "min": "6824",
            "max": "7040",
            "value": "2830"
          },
          {
            "min": "7041",
            "max": "7263",
            "value": "2840"
          },
          {
            "min": "7264",
            "max": "7494",
            "value": "2850"
          },
          {
            "min": "7495",
            "max": "7732",
            "value": "2860"
          },
          {
            "min": "7733",
            "max": "7977",
            "value": "2870"
          },
          {
            "min": "7978",
            "max": "8230",
            "value": "2880"
          },
          {
            "min": "8231",
            "max": "8491",
            "value": "2890"
          },
          {
            "min": "8492",
            "max": "8761",
            "value": "2900"
          },
          {
            "min": "8762",
            "max": "9039",
            "value": "2910"
          },
          {
            "min": "9040",
            "max": "9326",
            "value": "2920"
          },
          {
            "min": "9327",
            "max": "9622",
            "value": "2930"
          },
          {
            "min": "9623",
            "max": "9928",
            "value": "2940"
          },
          {
            "min": "9929",
            "max": "10243",
            "value": "2950"
          },
          {
            "min": "10244",
            "max": "10568",
            "value": "2960"
          },
          {
            "min": "10569",
            "max": "10903",
            "value": "2970"
          },
          {
            "min": "10904",
            "max": "11250",
            "value": "2980"
          },
          {
            "min": "11251",
            "max": "11607",
            "value": "2990"
          },
          {
            "min": "11608",
            "max": "11975",
            "value": "3000"
          },
          {
            "min": "11976",
            "max": "12355",
            "value": "3010"
          },
          {
            "min": "12356",
            "max": "12747",
            "value": "3020"
          },
          {
            "min": "12748",
            "max": "13152",
            "value": "3030"
          },
          {
            "min": "13153",
            "max": "13570",
            "value": "3040"
          },
          {
            "min": "13571",
            "max": "14000",
            "value": "3050"
          },
          {
            "min": "14001",
            "max": "14445",
            "value": "3060"
          },
          {
            "min": "14446",
            "max": "14903",
            "value": "3070"
          },
          {
            "min": "14904",
            "max": "15376",
            "value": "3080"
          },
          {
            "min": "15377",
            "max": "15865",
            "value": "3090"
          },
          {
            "min": "15866",
            "max": "16368",
            "value": "3100"
          },
          {
            "min": "16369",
            "max": "16888",
            "value": "3110"
          },
          {
            "min": "16889",
            "max": "17424",
            "value": "3120"
          },
          {
            "min": "17425",
            "max": "17977",
            "value": "3130"
          },
          {
            "min": "17978",
            "max": "18548",
            "value": "3140"
          },
          {
            "min": "18549",
            "max": "19136",
            "value": "3150"
          },
          {
            "min": "19137",
            "max": "19744",
            "value": "3160"
          },
          {
            "min": "19745",
            "max": "20371",
            "value": "3170"
          },
          {
            "min": "20372",
            "max": "21017",
            "value": "3180"
          },
          {
            "min": "21018",
            "max": "21684",
            "value": "3190"
          },
          {
            "min": "21685",
            "max": "22373",
            "value": "3200"
          },
          {
            "min": "22374",
            "max": "23083",
            "value": "3210"
          },
          {
            "min": "23084",
            "max": "23816",
            "value": "3220"
          },
          {
            "min": "23817",
            "max": "24572",
            "value": "3230"
          },
          {
            "min": "24573",
            "max": "25352",
            "value": "3240"
          },
          {
            "min": "25353",
            "max": "26157",
            "value": "3250"
          },
          {
            "min": "26158",
            "max": "26987",
            "value": "3260"
          },
          {
            "min": "26988",
            "max": "27844",
            "value": "3270"
          },
          {
            "min": "27845",
            "max": "28727",
            "value": "3280"
          },
          {
            "min": "28728",
            "max": "29639",
            "value": "3290"
          },
          {
            "min": "29640",
            "max": "30580",
            "value": "3300"
          },
          {
            "min": "30581",
            "max": "31551",
            "value": "3310"
          },
          {
            "min": "31552",
            "max": "32553",
            "value": "3320"
          },
          {
            "min": "32554",
            "max": "33586",
            "value": "3330"
          },
          {
            "min": "33587",
            "max": "34652",
            "value": "3340"
          },
          {
            "min": "34653",
            "max": "35752",
            "value": "3350"
          },
          {
            "min": "35753",
            "max": "36887",
            "value": "3360"
          },
          {
            "min": "36888",
            "max": "38058",
            "value": "3370"
          },
          {
            "min": "38059",
            "max": "39266",
            "value": "3380"
          },
          {
            "min": "39267",
            "max": "40512",
            "value": "3390"
          },
          {
            "min": "40513",
            "max": "41798",
            "value": "3400"
          },
          {
            "min": "41799",
            "max": "43125",
            "value": "3410"
          },
          {
            "min": "43126",
            "max": "44494",
            "value": "3420"
          },
          {
            "min": "44495",
            "max": "45907",
            "value": "3430"
          },
          {
            "min": "45908",
            "max": "47364",
            "value": "3440"
          },
          {
            "min": "47365",
            "max": "48867",
            "value": "3450"
          },
          {
            "min": "48868",
            "max": "50419",
            "value": "3460"
          },
          {
            "min": "50420",
            "max": "52019",
            "value": "3470"
          },
          {
            "min": "52020",
            "max": "53670",
            "value": "3480"
          },
          {
            "min": "53671",
            "max": "55374",
            "value": "3490"
          },
          {
            "min": "55375",
            "max": "57132",
            "value": "3500"
          },
          {
            "min": "57133",
            "max": "58945",
            "value": "3510"
          },
          {
            "min": "58946",
            "max": "60817",
            "value": "3520"
          },
          {
            "min": "60818",
            "max": "62747",
            "value": "3530"
          },
          {
            "min": "62748",
            "max": "64739",
            "value": "3540"
          },
          {
            "min": "64740",
            "max": "66794",
            "value": "3550"
          },
          {
            "min": "66795",
            "max": "68914",
            "value": "3560"
          },
          {
            "min": "68915",
            "max": "71102",
            "value": "3570"
          },
          {
            "min": "71103",
            "max": "73359",
            "value": "3580"
          },
          {
            "min": "73360",
            "max": "75688",
            "value": "3590"
          },
          {
            "min": "75689",
            "max": "78090",
            "value": "3600"
          },
          {
            "min": "78091",
            "max": "80569",
            "value": "3610"
          },
          {
            "min": "80570",
            "max": "83127",
            "value": "3620"
          },
          {
            "min": "83128",
            "max": "85765",
            "value": "3630"
          },
          {
            "min": "85766",
            "max": "88488",
            "value": "3640"
          },
          {
            "min": "88489",
            "max": "91297",
            "value": "3650"
          },
          {
            "min": "91298",
            "max": "94195",
            "value": "3660"
          },
          {
            "min": "94196",
            "max": "97185",
            "value": "3670"
          },
          {
            "min": "97186",
            "max": "100270",
            "value": "3680"
          },
          {
            "min": "100271",
            "max": "103453",
            "value": "3690"
          },
          {
            "min": "103454",
            "max": "106737",
            "value": "3700"
          },
          {
            "min": "106738",
            "max": "110125",
            "value": "3710"
          },
          {
            "min": "110126",
            "max": "113621",
            "value": "3720"
          },
          {
            "min": "113622",
            "max": "117227",
            "value": "3730"
          },
          {
            "min": "117228",
            "max": "120949",
            "value": "3740"
          },
          {
            "min": "120950",
            "max": "124788",
            "value": "3750"
          },
          {
            "min": "124789",
            "max": "128749",
            "value": "3760"
          },
          {
            "min": "128750",
            "max": "132836",
            "value": "3770"
          },
          {
            "min": "132837",
            "max": "137053",
            "value": "3780"
          },
          {
            "min": "137054",
            "max": "141403",
            "value": "3790"
          },
          {
            "min": "141404",
            "max": "145892",
            "value": "3800"
          },
          {
            "min": "145893",
            "max": "150523",
            "value": "3810"
          },
          {
            "min": "150524",
            "max": "155301",
            "value": "3820"
          },
          {
            "min": "155302",
            "max": "160231",
            "value": "3830"
          },
          {
            "min": "160232",
            "max": "165317",
            "value": "3840"
          },
          {
            "min": "165318",
            "max": "170565",
            "value": "3850"
          },
          {
            "min": "170566",
            "max": "175979",
            "value": "3860"
          },
          {
            "min": "175980",
            "max": "181566",
            "value": "3870"
          },
          {
            "min": "181567",
            "max": "187329",
            "value": "3880"
          },
          {
            "min": "187330",
            "max": "193276",
            "value": "3890"
          },
          {
            "min": "193277",
            "max": "199411",
            "value": "3900"
          },
          {
            "min": "199412",
            "max": "205741",
            "value": "3910"
          },
          {
            "min": "205742",
            "max": "212272",
            "value": "3920"
          },
          {
            "min": "212273",
            "max": "219010",
            "value": "3930"
          },
          {
            "min": "219011",
            "max": "225962",
            "value": "3940"
          },
          {
            "min": "225963",
            "max": "233135",
            "value": "3950"
          },
          {
            "min": "233136",
            "max": "240535",
            "value": "3960"
          },
          {
            "min": "240536",
            "max": "248171",
            "value": "3970"
          },
          {
            "min": "248172",
            "max": "256049",
            "value": "3980"
          },
          {
            "min": "256050",
            "max": "264177",
            "value": "3990"
          },
          {
            "min": "264178",
            "max": "272562",
            "value": "4000"
          },
          {
            "min": "272563",
            "max": "281215",
            "value": "4010"
          },
          {
            "min": "281216",
            "max": "290141",
            "value": "4020"
          },
          {
            "min": "290142",
            "max": "299351",
            "value": "4030"
          },
          {
            "min": "299352",
            "max": "308854",
            "value": "4040"
          },
          {
            "min": "308855",
            "max": "318658",
            "value": "4050"
          },
          {
            "min": "318659",
            "max": "328773",
            "value": "4060"
          },
          {
            "min": "328774",
            "max": "339210",
            "value": "4070"
          },
          {
            "min": "339211",
            "max": "349977",
            "value": "4080"
          },
          {
            "min": "349978",
            "max": "361087",
            "value": "4090"
          },
          {
            "min": "361088",
            "max": "372549",
            "value": "4100"
          },
          {
            "min": "372550",
            "max": "384375",
            "value": "4110"
          },
          {
            "min": "384376",
            "max": "396576",
            "value": "4120"
          },
          {
            "min": "396577",
            "max": "409165",
            "value": "4130"
          },
          {
            "min": "409166",
            "max": "422153",
            "value": "4140"
          },
          {
            "min": "422154",
            "max": "435554",
            "value": "4150"
          },
          {
            "min": "435555",
            "max": "449380",
            "value": "4160"
          },
          {
            "min": "449381",
            "max": "463645",
            "value": "4170"
          },
          {
            "min": "463646",
            "max": "478362",
            "value": "4180"
          },
          {
            "min": "478363",
            "max": "493547",
            "value": "4190"
          },
          {
            "min": "493548",
            "max": "509214",
            "value": "4200"
          },
          {
            "min": "509215",
            "max": "525378",
            "value": "4210"
          },
          {
            "min": "525379",
            "max": "542056",
            "value": "4220"
          },
          {
            "min": "542057",
            "max": "559262",
            "value": "4230"
          },
          {
            "min": "559263",
            "max": "577015",
            "value": "4240"
          },
          {
            "min": "577016",
            "max": "595332",
            "value": "4250"
          },
          {
            "min": "595333",
            "max": "614230",
            "value": "4260"
          },
          {
            "min": "614231",
            "max": "633727",
            "value": "4270"
          },
          {
            "min": "633728",
            "max": "653844",
            "value": "4280"
          },
          {
            "min": "653845",
            "max": "674599",
            "value": "4290"
          },
          {
            "min": "674600",
            "max": "696013",
            "value": "4300"
          },
          {
            "min": "696014",
            "max": "718107",
            "value": "4310"
          },
          {
            "min": "718108",
            "max": "740903",
            "value": "4320"
          },
          {
            "min": "740904",
            "max": "764421",
            "value": "4330"
          },
          {
            "min": "764422",
            "max": "788687",
            "value": "4340"
          },
          {
            "min": "788688",
            "max": "813722",
            "value": "4350"
          },
          {
            "min": "813723",
            "max": "839553",
            "value": "4360"
          },
          {
            "min": "839554",
            "max": "866203",
            "value": "4370"
          },
          {
            "min": "866204",
            "max": "893699",
            "value": "4380"
          },
          {
            "min": "893700",
            "max": "922068",
            "value": "4390"
          },
          {
            "min": "922069",
            "max": "951338",
            "value": "4400"
          },
          {
            "min": "951339",
            "max": "981537",
            "value": "4410"
          },
          {
            "min": "981538",
            "max": "1012694",
            "value": "4420"
          },
          {
            "min": "1012695",
            "max": "1044840",
            "value": "4430"
          },
          {
            "min": "1044841",
            "max": "1078007",
            "value": "4440"
          },
          {
            "min": "1078008",
            "max": "1112227",
            "value": "4450"
          },
          {
            "min": "1112228",
            "max": "1147533",
            "value": "4460"
          },
          {
            "min": "1147534",
            "max": "1183959",
            "value": "4470"
          },
          {
            "min": "1183960",
            "max": "1221542",
            "value": "4480"
          },
          {
            "min": "1221543",
            "max": "1260318",
            "value": "4490"
          },
          {
            "min": "1260319",
            "max": "1300325",
            "value": "4500"
          },
          {
            "min": "1300326",
            "max": "1341602",
            "value": "4510"
          },
          {
            "min": "1341603",
            "max": "1384189",
            "value": "4520"
          },
          {
            "min": "1384190",
            "max": "1428127",
            "value": "4530"
          },
          {
            "min": "1428128",
            "max": "1473461",
            "value": "4540"
          },
          {
            "min": "1473462",
            "max": "1520234",
            "value": "4550"
          },
          {
            "min": "1520235",
            "max": "1568491",
            "value": "4560"
          },
          {
            "min": "1568492",
            "max": "1618280",
            "value": "4570"
          },
          {
            "min": "1618281",
            "max": "1669650",
            "value": "4580"
          },
          {
            "min": "1669651",
            "max": "1722651",
            "value": "4590"
          },
          {
            "min": "1722652",
            "max": "1777333",
            "value": "4600"
          },
          {
            "min": "1777334",
            "max": "1833752",
            "value": "4610"
          },
          {
            "min": "1833753",
            "max": "1891962",
            "value": "4620"
          },
          {
            "min": "1891963",
            "max": "1952019",
            "value": "4630"
          },
          {
            "min": "1952020",
            "max": "2013983",
            "value": "4640"
          },
          {
            "min": "2013984",
            "max": "2077913",
            "value": "4650"
          },
          {
            "min": "2077914",
            "max": "2143873",
            "value": "4660"
          },
          {
            "min": "2143874",
            "max": "2211927",
            "value": "4670"
          },
          {
            "min": "2211928",
            "max": "2282141",
            "value": "4680"
          },
          {
            "min": "2282142",
            "max": "2354584",
            "value": "4690"
          },
          {
            "min": "2354585",
            "max": "2429327",
            "value": "4700"
          },
          {
            "min": "2429328",
            "max": "2506442",
            "value": "4710"
          },
          {
            "min": "2506443",
            "max": "2586005",
            "value": "4720"
          },
          {
            "min": "2586006",
            "max": "2668094",
            "value": "4730"
          },
          {
            "min": "2668095",
            "max": "2752788",
            "value": "4740"
          },
          {
            "min": "2752789",
            "max": "2840171",
            "value": "4750"
          },
          {
            "min": "2840172",
            "max": "2930328",
            "value": "4760"
          },
          {
            "min": "2930329",
            "max": "3023346",
            "value": "4770"
          },
          {
            "min": "3023347",
            "max": "3119318",
            "value": "4780"
          },
          {
            "min": "3119319",
            "max": "3218335",
            "value": "4790"
          },
          {
            "min": "3218336",
            "max": "3320496",
            "value": "4800"
          },
          {
            "min": "3320497",
            "max": "3425900",
            "value": "4810"
          },
          {
            "min": "3425901",
            "max": "3534650",
            "value": "4820"
          },
          {
            "min": "3534651",
            "max": "3646852",
            "value": "4830"
          },
          {
            "min": "3646853",
            "max": "3762615",
            "value": "4840"
          },
          {
            "min": "3762616",
            "max": "3882054",
            "value": "4850"
          },
          {
            "min": "3882055",
            "max": "4005283",
            "value": "4860"
          },
          {
            "min": "4005284",
            "max": "4132425",
            "value": "4870"
          },
          {
            "min": "4132426",
            "max": "4263602",
            "value": "4880"
          },
          {
            "min": "4263603",
            "max": "4398943",
            "value": "4890"
          },
          {
            "min": "4398944",
            "max": "4538581",
            "value": "4900"
          },
          {
            "min": "4538582",
            "max": "4682651",
            "value": "4910"
          },
          {
            "min": "4682652",
            "max": "4831294",
            "value": "4920"
          },
          {
            "min": "4831295",
            "max": "4984656",
            "value": "4930"
          },
          {
            "min": "4984657",
            "max": "5142886",
            "value": "4940"
          },
          {
            "min": "5142887",
            "max": "5306138",
            "value": "4950"
          },
          {
            "min": "5306139",
            "max": "5474573",
            "value": "4960"
          },
          {
            "min": "5474574",
            "max": "5648355",
            "value": "4970"
          },
          {
            "min": "5648356",
            "max": "5827653",
            "value": "4980"
          },
          {
            "min": "5827654",
            "max": "5999994",
            "value": "4990"
          }
        ],
        "manufacturing": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "210"
          },
          {
            "min": "3",
            "max": "3",
            "value": "330"
          },
          {
            "min": "4",
            "max": "4",
            "value": "420"
          },
          {
            "min": "5",
            "max": "5",
            "value": "480"
          },
          {
            "min": "6",
            "max": "6",
            "value": "540"
          },
          {
            "min": "7",
            "max": "7",
            "value": "580"
          },
          {
            "min": "8",
            "max": "8",
            "value": "620"
          },
          {
            "min": "9",
            "max": "9",
            "value": "660"
          },
          {
            "min": "10",
            "max": "10",
            "value": "690"
          },
          {
            "min": "11",
            "max": "11",
            "value": "720"
          },
          {
            "min": "12",
            "max": "12",
            "value": "750"
          },
          {
            "min": "13",
            "max": "13",
            "value": "770"
          },
          {
            "min": "14",
            "max": "14",
            "value": "790"
          },
          {
            "min": "15",
            "max": "15",
            "value": "810"
          },
          {
            "min": "16",
            "max": "16",
            "value": "830"
          },
          {
            "min": "17",
            "max": "17",
            "value": "850"
          },
          {
            "min": "18",
            "max": "18",
            "value": "870"
          },
          {
            "min": "19",
            "max": "19",
            "value": "880"
          },
          {
            "min": "20",
            "max": "20",
            "value": "900"
          },
          {
            "min": "21",
            "max": "21",
            "value": "910"
          },
          {
            "min": "22",
            "max": "22",
            "value": "930"
          },
          {
            "min": "23",
            "max": "23",
            "value": "940"
          },
          {
            "min": "24",
            "max": "24",
            "value": "950"
          },
          {
            "min": "25",
            "max": "25",
            "value": "970"
          },
          {
            "min": "26",
            "max": "26",
            "value": "980"
          },
          {
            "min": "27",
            "max": "27",
            "value": "990"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1000"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1010"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1020"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1030"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1040"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1050"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1060"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1070"
          },
          {
            "min": "36",
            "max": "37",
            "value": "1080"
          },
          {
            "min": "38",
            "max": "38",
            "value": "1090"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1100"
          },
          {
            "min": "40",
            "max": "41",
            "value": "1110"
          },
          {
            "min": "42",
            "max": "42",
            "value": "1120"
          },
          {
            "min": "43",
            "max": "43",
            "value": "1130"
          },
          {
            "min": "44",
            "max": "45",
            "value": "1140"
          },
          {
            "min": "46",
            "max": "46",
            "value": "1150"
          },
          {
            "min": "47",
            "max": "48",
            "value": "1160"
          },
          {
            "min": "49",
            "max": "50",
            "value": "1170"
          },
          {
            "min": "51",
            "max": "51",
            "value": "1180"
          },
          {
            "min": "52",
            "max": "53",
            "value": "1190"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1200"
          },
          {
            "min": "56",
            "max": "57",
            "value": "1210"
          },
          {
            "min": "58",
            "max": "59",
            "value": "1220"
          },
          {
            "min": "60",
            "max": "61",
            "value": "1230"
          },
          {
            "min": "62",
            "max": "63",
            "value": "1240"
          },
          {
            "min": "64",
            "max": "65",
            "value": "1250"
          },
          {
            "min": "66",
            "max": "67",
            "value": "1260"
          },
          {
            "min": "68",
            "max": "70",
            "value": "1270"
          },
          {
            "min": "71",
            "max": "72",
            "value": "1280"
          },
          {
            "min": "73",
            "max": "74",
            "value": "1290"
          },
          {
            "min": "75",
            "max": "77",
            "value": "1300"
          },
          {
            "min": "78",
            "max": "80",
            "value": "1310"
          },
          {
            "min": "81",
            "max": "82",
            "value": "1320"
          },
          {
            "min": "83",
            "max": "85",
            "value": "1330"
          },
          {
            "min": "86",
            "max": "88",
            "value": "1340"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1350"
          },
          {
            "min": "92",
            "max": "94",
            "value": "1360"
          },
          {
            "min": "95",
            "max": "97",
            "value": "1370"
          },
          {
            "min": "98",
            "max": "101",
            "value": "1380"
          },
          {
            "min": "102",
            "max": "104",
            "value": "1390"
          },
          {
            "min": "105",
            "max": "108",
            "value": "1400"
          },
          {
            "min": "109",
            "max": "111",
            "value": "1410"
          },
          {
            "min": "112",
            "max": "115",
            "value": "1420"
          },
          {
            "min": "116",
            "max": "119",
            "value": "1430"
          },
          {
            "min": "120",
            "max": "123",
            "value": "1440"
          },
          {
            "min": "124",
            "max": "127",
            "value": "1450"
          },
          {
            "min": "128",
            "max": "132",
            "value": "1460"
          },
          {
            "min": "133",
            "max": "136",
            "value": "1470"
          },
          {
            "min": "137",
            "max": "141",
            "value": "1480"
          },
          {
            "min": "142",
            "max": "145",
            "value": "1490"
          },
          {
            "min": "146",
            "max": "150",
            "value": "1500"
          },
          {
            "min": "151",
            "max": "156",
            "value": "1510"
          },
          {
            "min": "157",
            "max": "161",
            "value": "1520"
          },
          {
            "min": "162",
            "max": "166",
            "value": "1530"
          },
          {
            "min": "167",
            "max": "172",
            "value": "1540"
          },
          {
            "min": "173",
            "max": "178",
            "value": "1550"
          },
          {
            "min": "179",
            "max": "184",
            "value": "1560"
          },
          {
            "min": "185",
            "max": "190",
            "value": "1570"
          },
          {
            "min": "191",
            "max": "197",
            "value": "1580"
          },
          {
            "min": "198",
            "max": "203",
            "value": "1590"
          },
          {
            "min": "204",
            "max": "210",
            "value": "1600"
          },
          {
            "min": "211",
            "max": "217",
            "value": "1610"
          },
          {
            "min": "218",
            "max": "225",
            "value": "1620"
          },
          {
            "min": "226",
            "max": "232",
            "value": "1630"
          },
          {
            "min": "233",
            "max": "240",
            "value": "1640"
          },
          {
            "min": "241",
            "max": "248",
            "value": "1650"
          },
          {
            "min": "249",
            "max": "257",
            "value": "1660"
          },
          {
            "min": "258",
            "max": "265",
            "value": "1670"
          },
          {
            "min": "266",
            "max": "274",
            "value": "1680"
          },
          {
            "min": "275",
            "max": "284",
            "value": "1690"
          },
          {
            "min": "285",
            "max": "293",
            "value": "1700"
          },
          {
            "min": "294",
            "max": "303",
            "value": "1710"
          },
          {
            "min": "304",
            "max": "314",
            "value": "1720"
          },
          {
            "min": "315",
            "max": "324",
            "value": "1730"
          },
          {
            "min": "325",
            "max": "335",
            "value": "1740"
          },
          {
            "min": "336",
            "max": "347",
            "value": "1750"
          },
          {
            "min": "348",
            "max": "359",
            "value": "1760"
          },
          {
            "min": "360",
            "max": "371",
            "value": "1770"
          },
          {
            "min": "372",
            "max": "383",
            "value": "1780"
          },
          {
            "min": "384",
            "max": "396",
            "value": "1790"
          },
          {
            "min": "397",
            "max": "410",
            "value": "1800"
          },
          {
            "min": "411",
            "max": "424",
            "value": "1810"
          },
          {
            "min": "425",
            "max": "438",
            "value": "1820"
          },
          {
            "min": "439",
            "max": "453",
            "value": "1830"
          },
          {
            "min": "454",
            "max": "468",
            "value": "1840"
          },
          {
            "min": "469",
            "max": "484",
            "value": "1850"
          },
          {
            "min": "485",
            "max": "501",
            "value": "1860"
          },
          {
            "min": "502",
            "max": "518",
            "value": "1870"
          },
          {
            "min": "519",
            "max": "535",
            "value": "1880"
          },
          {
            "min": "536",
            "max": "553",
            "value": "1890"
          },
          {
            "min": "554",
            "max": "572",
            "value": "1900"
          },
          {
            "min": "573",
            "max": "591",
            "value": "1910"
          },
          {
            "min": "592",
            "max": "611",
            "value": "1920"
          },
          {
            "min": "612",
            "max": "632",
            "value": "1930"
          },
          {
            "min": "633",
            "max": "654",
            "value": "1940"
          },
          {
            "min": "655",
            "max": "676",
            "value": "1950"
          },
          {
            "min": "677",
            "max": "699",
            "value": "1960"
          },
          {
            "min": "700",
            "max": "722",
            "value": "1970"
          },
          {
            "min": "723",
            "max": "747",
            "value": "1980"
          },
          {
            "min": "748",
            "max": "772",
            "value": "1990"
          },
          {
            "min": "773",
            "max": "798",
            "value": "2000"
          },
          {
            "min": "799",
            "max": "826",
            "value": "2010"
          },
          {
            "min": "827",
            "max": "854",
            "value": "2020"
          },
          {
            "min": "855",
            "max": "883",
            "value": "2030"
          },
          {
            "min": "884",
            "max": "912",
            "value": "2040"
          },
          {
            "min": "913",
            "max": "943",
            "value": "2050"
          },
          {
            "min": "944",
            "max": "975",
            "value": "2060"
          },
          {
            "min": "976",
            "max": "1008",
            "value": "2070"
          },
          {
            "min": "1009",
            "max": "1043",
            "value": "2080"
          },
          {
            "min": "1044",
            "max": "1078",
            "value": "2090"
          },
          {
            "min": "1079",
            "max": "1115",
            "value": "2100"
          },
          {
            "min": "1116",
            "max": "1152",
            "value": "2110"
          },
          {
            "min": "1153",
            "max": "1191",
            "value": "2120"
          },
          {
            "min": "1192",
            "max": "1232",
            "value": "2130"
          },
          {
            "min": "1233",
            "max": "1274",
            "value": "2140"
          },
          {
            "min": "1275",
            "max": "1317",
            "value": "2150"
          },
          {
            "min": "1318",
            "max": "1361",
            "value": "2160"
          },
          {
            "min": "1362",
            "max": "1408",
            "value": "2170"
          },
          {
            "min": "1409",
            "max": "1455",
            "value": "2180"
          },
          {
            "min": "1456",
            "max": "1505",
            "value": "2190"
          },
          {
            "min": "1506",
            "max": "1556",
            "value": "2200"
          },
          {
            "min": "1557",
            "max": "1608",
            "value": "2210"
          },
          {
            "min": "1609",
            "max": "1663",
            "value": "2220"
          },
          {
            "min": "1664",
            "max": "1719",
            "value": "2230"
          },
          {
            "min": "1720",
            "max": "1778",
            "value": "2240"
          },
          {
            "min": "1779",
            "max": "1838",
            "value": "2250"
          },
          {
            "min": "1839",
            "max": "1900",
            "value": "2260"
          },
          {
            "min": "1901",
            "max": "1965",
            "value": "2270"
          },
          {
            "min": "1966",
            "max": "2031",
            "value": "2280"
          },
          {
            "min": "2032",
            "max": "2100",
            "value": "2290"
          },
          {
            "min": "2101",
            "max": "2171",
            "value": "2300"
          },
          {
            "min": "2172",
            "max": "2245",
            "value": "2310"
          },
          {
            "min": "2246",
            "max": "2321",
            "value": "2320"
          },
          {
            "min": "2322",
            "max": "2400",
            "value": "2330"
          },
          {
            "min": "2401",
            "max": "2481",
            "value": "2340"
          },
          {
            "min": "2482",
            "max": "2565",
            "value": "2350"
          },
          {
            "min": "2566",
            "max": "2652",
            "value": "2360"
          },
          {
            "min": "2653",
            "max": "2742",
            "value": "2370"
          },
          {
            "min": "2743",
            "max": "2835",
            "value": "2380"
          },
          {
            "min": "2836",
            "max": "2931",
            "value": "2390"
          },
          {
            "min": "2932",
            "max": "3031",
            "value": "2400"
          },
          {
            "min": "3032",
            "max": "3133",
            "value": "2410"
          },
          {
            "min": "3134",
            "max": "3240",
            "value": "2420"
          },
          {
            "min": "3241",
            "max": "3349",
            "value": "2430"
          },
          {
            "min": "3350",
            "max": "3463",
            "value": "2440"
          },
          {
            "min": "3464",
            "max": "3580",
            "value": "2450"
          },
          {
            "min": "3581",
            "max": "3702",
            "value": "2460"
          },
          {
            "min": "3703",
            "max": "3827",
            "value": "2470"
          },
          {
            "min": "3828",
            "max": "3957",
            "value": "2480"
          },
          {
            "min": "3958",
            "max": "4091",
            "value": "2490"
          },
          {
            "min": "4092",
            "max": "4230",
            "value": "2500"
          },
          {
            "min": "4231",
            "max": "4373",
            "value": "2510"
          },
          {
            "min": "4374",
            "max": "4521",
            "value": "2520"
          },
          {
            "min": "4522",
            "max": "4675",
            "value": "2530"
          },
          {
            "min": "4676",
            "max": "4833",
            "value": "2540"
          },
          {
            "min": "4834",
            "max": "4997",
            "value": "2550"
          },
          {
            "min": "4998",
            "max": "5166",
            "value": "2560"
          },
          {
            "min": "5167",
            "max": "5341",
            "value": "2570"
          },
          {
            "min": "5342",
            "max": "5522",
            "value": "2580"
          },
          {
            "min": "5523",
            "max": "5710",
            "value": "2590"
          },
          {
            "min": "5711",
            "max": "5903",
            "value": "2600"
          },
          {
            "min": "5904",
            "max": "6103",
            "value": "2610"
          },
          {
            "min": "6104",
            "max": "6310",
            "value": "2620"
          },
          {
            "min": "6311",
            "max": "6524",
            "value": "2630"
          },
          {
            "min": "6525",
            "max": "6745",
            "value": "2640"
          },
          {
            "min": "6746",
            "max": "6974",
            "value": "2650"
          },
          {
            "min": "6975",
            "max": "7210",
            "value": "2660"
          },
          {
            "min": "7211",
            "max": "7455",
            "value": "2670"
          },
          {
            "min": "7456",
            "max": "7707",
            "value": "2680"
          },
          {
            "min": "7708",
            "max": "7969",
            "value": "2690"
          },
          {
            "min": "7970",
            "max": "8239",
            "value": "2700"
          },
          {
            "min": "8240",
            "max": "8518",
            "value": "2710"
          },
          {
            "min": "8519",
            "max": "8807",
            "value": "2720"
          },
          {
            "min": "8808",
            "max": "9105",
            "value": "2730"
          },
          {
            "min": "9106",
            "max": "9414",
            "value": "2740"
          },
          {
            "min": "9415",
            "max": "9733",
            "value": "2750"
          },
          {
            "min": "9734",
            "max": "10063",
            "value": "2760"
          },
          {
            "min": "10064",
            "max": "10404",
            "value": "2770"
          },
          {
            "min": "10405",
            "max": "10757",
            "value": "2780"
          },
          {
            "min": "10758",
            "max": "11121",
            "value": "2790"
          },
          {
            "min": "11122",
            "max": "11498",
            "value": "2800"
          },
          {
            "min": "11499",
            "max": "11888",
            "value": "2810"
          },
          {
            "min": "11889",
            "max": "12291",
            "value": "2820"
          },
          {
            "min": "12292",
            "max": "12708",
            "value": "2830"
          },
          {
            "min": "12709",
            "max": "13138",
            "value": "2840"
          },
          {
            "min": "13139",
            "max": "13584",
            "value": "2850"
          },
          {
            "min": "13585",
            "max": "14044",
            "value": "2860"
          },
          {
            "min": "14045",
            "max": "14520",
            "value": "2870"
          },
          {
            "min": "14521",
            "max": "15012",
            "value": "2880"
          },
          {
            "min": "15013",
            "max": "15521",
            "value": "2890"
          },
          {
            "min": "15522",
            "max": "16047",
            "value": "2900"
          },
          {
            "min": "16048",
            "max": "16591",
            "value": "2910"
          },
          {
            "min": "16592",
            "max": "17154",
            "value": "2920"
          },
          {
            "min": "17155",
            "max": "17735",
            "value": "2930"
          },
          {
            "min": "17736",
            "max": "18336",
            "value": "2940"
          },
          {
            "min": "18337",
            "max": "18958",
            "value": "2950"
          },
          {
            "min": "18959",
            "max": "19600",
            "value": "2960"
          },
          {
            "min": "19601",
            "max": "20265",
            "value": "2970"
          },
          {
            "min": "20266",
            "max": "20952",
            "value": "2980"
          },
          {
            "min": "20953",
            "max": "21662",
            "value": "2990"
          },
          {
            "min": "21663",
            "max": "22396",
            "value": "3000"
          },
          {
            "min": "22397",
            "max": "23155",
            "value": "3010"
          },
          {
            "min": "23156",
            "max": "23940",
            "value": "3020"
          },
          {
            "min": "23941",
            "max": "24752",
            "value": "3030"
          },
          {
            "min": "24753",
            "max": "25591",
            "value": "3040"
          },
          {
            "min": "25592",
            "max": "26458",
            "value": "3050"
          },
          {
            "min": "26459",
            "max": "27355",
            "value": "3060"
          },
          {
            "min": "27356",
            "max": "28282",
            "value": "3070"
          },
          {
            "min": "28283",
            "max": "29241",
            "value": "3080"
          },
          {
            "min": "29242",
            "max": "30232",
            "value": "3090"
          },
          {
            "min": "30233",
            "max": "31257",
            "value": "3100"
          },
          {
            "min": "31258",
            "max": "32316",
            "value": "3110"
          },
          {
            "min": "32317",
            "max": "33411",
            "value": "3120"
          },
          {
            "min": "33412",
            "max": "34544",
            "value": "3130"
          },
          {
            "min": "34545",
            "max": "35715",
            "value": "3140"
          },
          {
            "min": "35716",
            "max": "36925",
            "value": "3150"
          },
          {
            "min": "36926",
            "max": "38177",
            "value": "3160"
          },
          {
            "min": "38178",
            "max": "39471",
            "value": "3170"
          },
          {
            "min": "39472",
            "max": "40809",
            "value": "3180"
          },
          {
            "min": "40810",
            "max": "42192",
            "value": "3190"
          },
          {
            "min": "42193",
            "max": "43622",
            "value": "3200"
          },
          {
            "min": "43623",
            "max": "45101",
            "value": "3210"
          },
          {
            "min": "45102",
            "max": "46630",
            "value": "3220"
          },
          {
            "min": "46631",
            "max": "48210",
            "value": "3230"
          },
          {
            "min": "48211",
            "max": "49844",
            "value": "3240"
          },
          {
            "min": "49845",
            "max": "51534",
            "value": "3250"
          },
          {
            "min": "51535",
            "max": "53280",
            "value": "3260"
          },
          {
            "min": "53281",
            "max": "55086",
            "value": "3270"
          },
          {
            "min": "55087",
            "max": "56954",
            "value": "3280"
          },
          {
            "min": "56955",
            "max": "58884",
            "value": "3290"
          },
          {
            "min": "58885",
            "max": "60880",
            "value": "3300"
          },
          {
            "min": "60881",
            "max": "62943",
            "value": "3310"
          },
          {
            "min": "62944",
            "max": "65077",
            "value": "3320"
          },
          {
            "min": "65078",
            "max": "67283",
            "value": "3330"
          },
          {
            "min": "67284",
            "max": "69563",
            "value": "3340"
          },
          {
            "min": "69564",
            "max": "71921",
            "value": "3350"
          },
          {
            "min": "71922",
            "max": "74359",
            "value": "3360"
          },
          {
            "min": "74360",
            "max": "76879",
            "value": "3370"
          },
          {
            "min": "76880",
            "max": "79485",
            "value": "3380"
          },
          {
            "min": "79486",
            "max": "82179",
            "value": "3390"
          },
          {
            "min": "82180",
            "max": "84965",
            "value": "3400"
          },
          {
            "min": "84966",
            "max": "87845",
            "value": "3410"
          },
          {
            "min": "87846",
            "max": "90822",
            "value": "3420"
          },
          {
            "min": "90823",
            "max": "93901",
            "value": "3430"
          },
          {
            "min": "93902",
            "max": "97084",
            "value": "3440"
          },
          {
            "min": "97085",
            "max": "100374",
            "value": "3450"
          },
          {
            "min": "100375",
            "max": "103777",
            "value": "3460"
          },
          {
            "min": "103778",
            "max": "107294",
            "value": "3470"
          },
          {
            "min": "107295",
            "max": "110931",
            "value": "3480"
          },
          {
            "min": "110932",
            "max": "114691",
            "value": "3490"
          },
          {
            "min": "114692",
            "max": "118578",
            "value": "3500"
          },
          {
            "min": "118579",
            "max": "122598",
            "value": "3510"
          },
          {
            "min": "122599",
            "max": "126753",
            "value": "3520"
          },
          {
            "min": "126754",
            "max": "131049",
            "value": "3530"
          },
          {
            "min": "131050",
            "max": "135491",
            "value": "3540"
          },
          {
            "min": "135492",
            "max": "140084",
            "value": "3550"
          },
          {
            "min": "140085",
            "max": "144832",
            "value": "3560"
          },
          {
            "min": "144833",
            "max": "149741",
            "value": "3570"
          },
          {
            "min": "149742",
            "max": "154817",
            "value": "3580"
          },
          {
            "min": "154818",
            "max": "160064",
            "value": "3590"
          },
          {
            "min": "160065",
            "max": "165490",
            "value": "3600"
          },
          {
            "min": "165491",
            "max": "171099",
            "value": "3610"
          },
          {
            "min": "171100",
            "max": "176898",
            "value": "3620"
          },
          {
            "min": "176899",
            "max": "182894",
            "value": "3630"
          },
          {
            "min": "182895",
            "max": "189094",
            "value": "3640"
          },
          {
            "min": "189095",
            "max": "195503",
            "value": "3650"
          },
          {
            "min": "195504",
            "max": "202130",
            "value": "3660"
          },
          {
            "min": "202131",
            "max": "208981",
            "value": "3670"
          },
          {
            "min": "208982",
            "max": "216064",
            "value": "3680"
          },
          {
            "min": "216065",
            "max": "223388",
            "value": "3690"
          },
          {
            "min": "223389",
            "max": "230960",
            "value": "3700"
          },
          {
            "min": "230961",
            "max": "238788",
            "value": "3710"
          },
          {
            "min": "238789",
            "max": "246882",
            "value": "3720"
          },
          {
            "min": "246883",
            "max": "255250",
            "value": "3730"
          },
          {
            "min": "255251",
            "max": "263902",
            "value": "3740"
          },
          {
            "min": "263903",
            "max": "272847",
            "value": "3750"
          },
          {
            "min": "272848",
            "max": "282095",
            "value": "3760"
          },
          {
            "min": "282096",
            "max": "291656",
            "value": "3770"
          },
          {
            "min": "291657",
            "max": "301542",
            "value": "3780"
          },
          {
            "min": "301543",
            "max": "311763",
            "value": "3790"
          },
          {
            "min": "311764",
            "max": "322330",
            "value": "3800"
          },
          {
            "min": "322331",
            "max": "333256",
            "value": "3810"
          },
          {
            "min": "333257",
            "max": "344551",
            "value": "3820"
          },
          {
            "min": "344552",
            "max": "356230",
            "value": "3830"
          },
          {
            "min": "356231",
            "max": "368304",
            "value": "3840"
          },
          {
            "min": "368305",
            "max": "380788",
            "value": "3850"
          },
          {
            "min": "380789",
            "max": "393695",
            "value": "3860"
          },
          {
            "min": "393696",
            "max": "407039",
            "value": "3870"
          },
          {
            "min": "407040",
            "max": "420836",
            "value": "3880"
          },
          {
            "min": "420837",
            "max": "435100",
            "value": "3890"
          },
          {
            "min": "435101",
            "max": "449848",
            "value": "3900"
          },
          {
            "min": "449849",
            "max": "465096",
            "value": "3910"
          },
          {
            "min": "465097",
            "max": "480860",
            "value": "3920"
          },
          {
            "min": "480861",
            "max": "497159",
            "value": "3930"
          },
          {
            "min": "497160",
            "max": "514011",
            "value": "3940"
          },
          {
            "min": "514012",
            "max": "531433",
            "value": "3950"
          },
          {
            "min": "531434",
            "max": "549446",
            "value": "3960"
          },
          {
            "min": "549447",
            "max": "568070",
            "value": "3970"
          },
          {
            "min": "568071",
            "max": "587324",
            "value": "3980"
          },
          {
            "min": "587325",
            "max": "607232",
            "value": "3990"
          },
          {
            "min": "607233",
            "max": "627814",
            "value": "4000"
          },
          {
            "min": "627815",
            "max": "649094",
            "value": "4010"
          },
          {
            "min": "649095",
            "max": "671095",
            "value": "4020"
          },
          {
            "min": "671096",
            "max": "693842",
            "value": "4030"
          },
          {
            "min": "693843",
            "max": "717360",
            "value": "4040"
          },
          {
            "min": "717361",
            "max": "741675",
            "value": "4050"
          },
          {
            "min": "741676",
            "max": "766814",
            "value": "4060"
          },
          {
            "min": "766815",
            "max": "792805",
            "value": "4070"
          },
          {
            "min": "792806",
            "max": "819677",
            "value": "4080"
          },
          {
            "min": "819678",
            "max": "847460",
            "value": "4090"
          },
          {
            "min": "847461",
            "max": "876185",
            "value": "4100"
          },
          {
            "min": "876186",
            "max": "905884",
            "value": "4110"
          },
          {
            "min": "905885",
            "max": "936589",
            "value": "4120"
          },
          {
            "min": "936590",
            "max": "968334",
            "value": "4130"
          },
          {
            "min": "968335",
            "max": "1001156",
            "value": "4140"
          },
          {
            "min": "1001157",
            "max": "1035091",
            "value": "4150"
          },
          {
            "min": "1035092",
            "max": "1070175",
            "value": "4160"
          },
          {
            "min": "1070176",
            "max": "1106449",
            "value": "4170"
          },
          {
            "min": "1106450",
            "max": "1143952",
            "value": "4180"
          },
          {
            "min": "1143953",
            "max": "1182726",
            "value": "4190"
          },
          {
            "min": "1182727",
            "max": "1222815",
            "value": "4200"
          },
          {
            "min": "1222816",
            "max": "1264263",
            "value": "4210"
          },
          {
            "min": "1264264",
            "max": "1307115",
            "value": "4220"
          },
          {
            "min": "1307116",
            "max": "1351420",
            "value": "4230"
          },
          {
            "min": "1351421",
            "max": "1397226",
            "value": "4240"
          },
          {
            "min": "1397227",
            "max": "1444586",
            "value": "4250"
          },
          {
            "min": "1444587",
            "max": "1493550",
            "value": "4260"
          },
          {
            "min": "1493551",
            "max": "1544174",
            "value": "4270"
          },
          {
            "min": "1544175",
            "max": "1596514",
            "value": "4280"
          },
          {
            "min": "1596515",
            "max": "1650628",
            "value": "4290"
          },
          {
            "min": "1650629",
            "max": "1706576",
            "value": "4300"
          },
          {
            "min": "1706577",
            "max": "1764421",
            "value": "4310"
          },
          {
            "min": "1764422",
            "max": "1824226",
            "value": "4320"
          },
          {
            "min": "1824227",
            "max": "1886058",
            "value": "4330"
          },
          {
            "min": "1886059",
            "max": "1949987",
            "value": "4340"
          },
          {
            "min": "1949988",
            "max": "2016082",
            "value": "4350"
          },
          {
            "min": "2016083",
            "max": "2084417",
            "value": "4360"
          },
          {
            "min": "2084418",
            "max": "2155069",
            "value": "4370"
          },
          {
            "min": "2155070",
            "max": "2228115",
            "value": "4380"
          },
          {
            "min": "2228116",
            "max": "2303637",
            "value": "4390"
          },
          {
            "min": "2303638",
            "max": "2381719",
            "value": "4400"
          },
          {
            "min": "2381720",
            "max": "2462448",
            "value": "4410"
          },
          {
            "min": "2462449",
            "max": "2545913",
            "value": "4420"
          },
          {
            "min": "2545914",
            "max": "2632207",
            "value": "4430"
          },
          {
            "min": "2632208",
            "max": "2721426",
            "value": "4440"
          },
          {
            "min": "2721427",
            "max": "2813669",
            "value": "4450"
          },
          {
            "min": "2813670",
            "max": "2909038",
            "value": "4460"
          },
          {
            "min": "2909039",
            "max": "3007641",
            "value": "4470"
          },
          {
            "min": "3007642",
            "max": "3109585",
            "value": "4480"
          },
          {
            "min": "3109586",
            "max": "3214985",
            "value": "4490"
          },
          {
            "min": "3214986",
            "max": "3323957",
            "value": "4500"
          },
          {
            "min": "3323958",
            "max": "3436623",
            "value": "4510"
          },
          {
            "min": "3436624",
            "max": "3553108",
            "value": "4520"
          },
          {
            "min": "3553109",
            "max": "3673541",
            "value": "4530"
          },
          {
            "min": "3673542",
            "max": "3798056",
            "value": "4540"
          },
          {
            "min": "3798057",
            "max": "3926791",
            "value": "4550"
          },
          {
            "min": "3926792",
            "max": "4059890",
            "value": "4560"
          },
          {
            "min": "4059891",
            "max": "4197501",
            "value": "4570"
          },
          {
            "min": "4197502",
            "max": "4339776",
            "value": "4580"
          },
          {
            "min": "4339777",
            "max": "4486873",
            "value": "4590"
          },
          {
            "min": "4486874",
            "max": "4638956",
            "value": "4600"
          },
          {
            "min": "4638957",
            "max": "4796194",
            "value": "4610"
          },
          {
            "min": "4796195",
            "max": "4958761",
            "value": "4620"
          },
          {
            "min": "4958762",
            "max": "5126839",
            "value": "4630"
          },
          {
            "min": "5126840",
            "max": "5300614",
            "value": "4640"
          },
          {
            "min": "5300615",
            "max": "5480279",
            "value": "4650"
          },
          {
            "min": "5480280",
            "max": "5666034",
            "value": "4660"
          },
          {
            "min": "5666035",
            "max": "5858085",
            "value": "4670"
          },
          {
            "min": "5858086",
            "max": "5999994",
            "value": "4680"
          }
        ],
        "healthcare": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "240"
          },
          {
            "min": "3",
            "max": "3",
            "value": "380"
          },
          {
            "min": "4",
            "max": "4",
            "value": "490"
          },
          {
            "min": "5",
            "max": "5",
            "value": "560"
          },
          {
            "min": "6",
            "max": "6",
            "value": "630"
          },
          {
            "min": "7",
            "max": "7",
            "value": "680"
          },
          {
            "min": "8",
            "max": "8",
            "value": "730"
          },
          {
            "min": "9",
            "max": "9",
            "value": "770"
          },
          {
            "min": "10",
            "max": "10",
            "value": "810"
          },
          {
            "min": "11",
            "max": "11",
            "value": "840"
          },
          {
            "min": "12",
            "max": "12",
            "value": "870"
          },
          {
            "min": "13",
            "max": "13",
            "value": "900"
          },
          {
            "min": "14",
            "max": "14",
            "value": "920"
          },
          {
            "min": "15",
            "max": "15",
            "value": "950"
          },
          {
            "min": "16",
            "max": "16",
            "value": "970"
          },
          {
            "min": "17",
            "max": "17",
            "value": "990"
          },
          {
            "min": "18",
            "max": "18",
            "value": "1010"
          },
          {
            "min": "19",
            "max": "19",
            "value": "1030"
          },
          {
            "min": "20",
            "max": "20",
            "value": "1050"
          },
          {
            "min": "21",
            "max": "21",
            "value": "1070"
          },
          {
            "min": "22",
            "max": "22",
            "value": "1080"
          },
          {
            "min": "23",
            "max": "23",
            "value": "1100"
          },
          {
            "min": "24",
            "max": "24",
            "value": "1110"
          },
          {
            "min": "25",
            "max": "25",
            "value": "1130"
          },
          {
            "min": "26",
            "max": "26",
            "value": "1140"
          },
          {
            "min": "27",
            "max": "27",
            "value": "1150"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1170"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1180"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1190"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1200"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1210"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1220"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1230"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1240"
          },
          {
            "min": "36",
            "max": "36",
            "value": "1250"
          },
          {
            "min": "37",
            "max": "37",
            "value": "1260"
          },
          {
            "min": "38",
            "max": "38",
            "value": "1270"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1280"
          },
          {
            "min": "40",
            "max": "40",
            "value": "1290"
          },
          {
            "min": "41",
            "max": "41",
            "value": "1300"
          },
          {
            "min": "42",
            "max": "42",
            "value": "1310"
          },
          {
            "min": "43",
            "max": "44",
            "value": "1320"
          },
          {
            "min": "45",
            "max": "45",
            "value": "1330"
          },
          {
            "min": "46",
            "max": "46",
            "value": "1340"
          },
          {
            "min": "47",
            "max": "48",
            "value": "1350"
          },
          {
            "min": "49",
            "max": "49",
            "value": "1360"
          },
          {
            "min": "50",
            "max": "50",
            "value": "1370"
          },
          {
            "min": "51",
            "max": "52",
            "value": "1380"
          },
          {
            "min": "53",
            "max": "53",
            "value": "1390"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1400"
          },
          {
            "min": "56",
            "max": "56",
            "value": "1410"
          },
          {
            "min": "57",
            "max": "58",
            "value": "1420"
          },
          {
            "min": "59",
            "max": "60",
            "value": "1430"
          },
          {
            "min": "61",
            "max": "62",
            "value": "1440"
          },
          {
            "min": "63",
            "max": "63",
            "value": "1450"
          },
          {
            "min": "64",
            "max": "65",
            "value": "1460"
          },
          {
            "min": "66",
            "max": "67",
            "value": "1470"
          },
          {
            "min": "68",
            "max": "69",
            "value": "1480"
          },
          {
            "min": "70",
            "max": "71",
            "value": "1490"
          },
          {
            "min": "72",
            "max": "73",
            "value": "1500"
          },
          {
            "min": "74",
            "max": "75",
            "value": "1510"
          },
          {
            "min": "76",
            "max": "78",
            "value": "1520"
          },
          {
            "min": "79",
            "max": "80",
            "value": "1530"
          },
          {
            "min": "81",
            "max": "82",
            "value": "1540"
          },
          {
            "min": "83",
            "max": "85",
            "value": "1550"
          },
          {
            "min": "86",
            "max": "87",
            "value": "1560"
          },
          {
            "min": "88",
            "max": "90",
            "value": "1570"
          },
          {
            "min": "91",
            "max": "92",
            "value": "1580"
          },
          {
            "min": "93",
            "max": "95",
            "value": "1590"
          },
          {
            "min": "96",
            "max": "98",
            "value": "1600"
          },
          {
            "min": "99",
            "max": "100",
            "value": "1610"
          },
          {
            "min": "101",
            "max": "103",
            "value": "1620"
          },
          {
            "min": "104",
            "max": "106",
            "value": "1630"
          },
          {
            "min": "107",
            "max": "109",
            "value": "1640"
          },
          {
            "min": "110",
            "max": "113",
            "value": "1650"
          },
          {
            "min": "114",
            "max": "116",
            "value": "1660"
          },
          {
            "min": "117",
            "max": "119",
            "value": "1670"
          },
          {
            "min": "120",
            "max": "123",
            "value": "1680"
          },
          {
            "min": "124",
            "max": "126",
            "value": "1690"
          },
          {
            "min": "127",
            "max": "130",
            "value": "1700"
          },
          {
            "min": "131",
            "max": "134",
            "value": "1710"
          },
          {
            "min": "135",
            "max": "138",
            "value": "1720"
          },
          {
            "min": "139",
            "max": "142",
            "value": "1730"
          },
          {
            "min": "143",
            "max": "146",
            "value": "1740"
          },
          {
            "min": "147",
            "max": "150",
            "value": "1750"
          },
          {
            "min": "151",
            "max": "154",
            "value": "1760"
          },
          {
            "min": "155",
            "max": "159",
            "value": "1770"
          },
          {
            "min": "160",
            "max": "164",
            "value": "1780"
          },
          {
            "min": "165",
            "max": "168",
            "value": "1790"
          },
          {
            "min": "169",
            "max": "173",
            "value": "1800"
          },
          {
            "min": "174",
            "max": "178",
            "value": "1810"
          },
          {
            "min": "179",
            "max": "183",
            "value": "1820"
          },
          {
            "min": "184",
            "max": "189",
            "value": "1830"
          },
          {
            "min": "190",
            "max": "194",
            "value": "1840"
          },
          {
            "min": "195",
            "max": "200",
            "value": "1850"
          },
          {
            "min": "201",
            "max": "206",
            "value": "1860"
          },
          {
            "min": "207",
            "max": "212",
            "value": "1870"
          },
          {
            "min": "213",
            "max": "218",
            "value": "1880"
          },
          {
            "min": "219",
            "max": "224",
            "value": "1890"
          },
          {
            "min": "225",
            "max": "231",
            "value": "1900"
          },
          {
            "min": "232",
            "max": "237",
            "value": "1910"
          },
          {
            "min": "238",
            "max": "244",
            "value": "1920"
          },
          {
            "min": "245",
            "max": "251",
            "value": "1930"
          },
          {
            "min": "252",
            "max": "259",
            "value": "1940"
          },
          {
            "min": "260",
            "max": "266",
            "value": "1950"
          },
          {
            "min": "267",
            "max": "274",
            "value": "1960"
          },
          {
            "min": "275",
            "max": "282",
            "value": "1970"
          },
          {
            "min": "283",
            "max": "290",
            "value": "1980"
          },
          {
            "min": "291",
            "max": "298",
            "value": "1990"
          },
          {
            "min": "299",
            "max": "307",
            "value": "2000"
          },
          {
            "min": "308",
            "max": "316",
            "value": "2010"
          },
          {
            "min": "317",
            "max": "325",
            "value": "2020"
          },
          {
            "min": "326",
            "max": "335",
            "value": "2030"
          },
          {
            "min": "336",
            "max": "344",
            "value": "2040"
          },
          {
            "min": "345",
            "max": "354",
            "value": "2050"
          },
          {
            "min": "355",
            "max": "365",
            "value": "2060"
          },
          {
            "min": "366",
            "max": "375",
            "value": "2070"
          },
          {
            "min": "376",
            "max": "386",
            "value": "2080"
          },
          {
            "min": "387",
            "max": "397",
            "value": "2090"
          },
          {
            "min": "398",
            "max": "409",
            "value": "2100"
          },
          {
            "min": "410",
            "max": "421",
            "value": "2110"
          },
          {
            "min": "422",
            "max": "433",
            "value": "2120"
          },
          {
            "min": "434",
            "max": "445",
            "value": "2130"
          },
          {
            "min": "446",
            "max": "458",
            "value": "2140"
          },
          {
            "min": "459",
            "max": "472",
            "value": "2150"
          },
          {
            "min": "473",
            "max": "485",
            "value": "2160"
          },
          {
            "min": "486",
            "max": "499",
            "value": "2170"
          },
          {
            "min": "500",
            "max": "514",
            "value": "2180"
          },
          {
            "min": "515",
            "max": "529",
            "value": "2190"
          },
          {
            "min": "530",
            "max": "544",
            "value": "2200"
          },
          {
            "min": "545",
            "max": "560",
            "value": "2210"
          },
          {
            "min": "561",
            "max": "576",
            "value": "2220"
          },
          {
            "min": "577",
            "max": "593",
            "value": "2230"
          },
          {
            "min": "594",
            "max": "610",
            "value": "2240"
          },
          {
            "min": "611",
            "max": "628",
            "value": "2250"
          },
          {
            "min": "629",
            "max": "646",
            "value": "2260"
          },
          {
            "min": "647",
            "max": "665",
            "value": "2270"
          },
          {
            "min": "666",
            "max": "684",
            "value": "2280"
          },
          {
            "min": "685",
            "max": "704",
            "value": "2290"
          },
          {
            "min": "705",
            "max": "724",
            "value": "2300"
          },
          {
            "min": "725",
            "max": "745",
            "value": "2310"
          },
          {
            "min": "746",
            "max": "767",
            "value": "2320"
          },
          {
            "min": "768",
            "max": "789",
            "value": "2330"
          },
          {
            "min": "790",
            "max": "812",
            "value": "2340"
          },
          {
            "min": "813",
            "max": "835",
            "value": "2350"
          },
          {
            "min": "836",
            "max": "860",
            "value": "2360"
          },
          {
            "min": "861",
            "max": "885",
            "value": "2370"
          },
          {
            "min": "886",
            "max": "910",
            "value": "2380"
          },
          {
            "min": "911",
            "max": "937",
            "value": "2390"
          },
          {
            "min": "938",
            "max": "964",
            "value": "2400"
          },
          {
            "min": "965",
            "max": "992",
            "value": "2410"
          },
          {
            "min": "993",
            "max": "1021",
            "value": "2420"
          },
          {
            "min": "1022",
            "max": "1050",
            "value": "2430"
          },
          {
            "min": "1051",
            "max": "1081",
            "value": "2440"
          },
          {
            "min": "1082",
            "max": "1112",
            "value": "2450"
          },
          {
            "min": "1113",
            "max": "1144",
            "value": "2460"
          },
          {
            "min": "1145",
            "max": "1177",
            "value": "2470"
          },
          {
            "min": "1178",
            "max": "1211",
            "value": "2480"
          },
          {
            "min": "1212",
            "max": "1247",
            "value": "2490"
          },
          {
            "min": "1248",
            "max": "1283",
            "value": "2500"
          },
          {
            "min": "1284",
            "max": "1320",
            "value": "2510"
          },
          {
            "min": "1321",
            "max": "1358",
            "value": "2520"
          },
          {
            "min": "1359",
            "max": "1398",
            "value": "2530"
          },
          {
            "min": "1399",
            "max": "1438",
            "value": "2540"
          },
          {
            "min": "1439",
            "max": "1480",
            "value": "2550"
          },
          {
            "min": "1481",
            "max": "1523",
            "value": "2560"
          },
          {
            "min": "1524",
            "max": "1567",
            "value": "2570"
          },
          {
            "min": "1568",
            "max": "1612",
            "value": "2580"
          },
          {
            "min": "1613",
            "max": "1659",
            "value": "2590"
          },
          {
            "min": "1660",
            "max": "1707",
            "value": "2600"
          },
          {
            "min": "1708",
            "max": "1757",
            "value": "2610"
          },
          {
            "min": "1758",
            "max": "1808",
            "value": "2620"
          },
          {
            "min": "1809",
            "max": "1860",
            "value": "2630"
          },
          {
            "min": "1861",
            "max": "1914",
            "value": "2640"
          },
          {
            "min": "1915",
            "max": "1969",
            "value": "2650"
          },
          {
            "min": "1970",
            "max": "2026",
            "value": "2660"
          },
          {
            "min": "2027",
            "max": "2085",
            "value": "2670"
          },
          {
            "min": "2086",
            "max": "2146",
            "value": "2680"
          },
          {
            "min": "2147",
            "max": "2208",
            "value": "2690"
          },
          {
            "min": "2209",
            "max": "2272",
            "value": "2700"
          },
          {
            "min": "2273",
            "max": "2338",
            "value": "2710"
          },
          {
            "min": "2339",
            "max": "2405",
            "value": "2720"
          },
          {
            "min": "2406",
            "max": "2475",
            "value": "2730"
          },
          {
            "min": "2476",
            "max": "2547",
            "value": "2740"
          },
          {
            "min": "2548",
            "max": "2621",
            "value": "2750"
          },
          {
            "min": "2622",
            "max": "2697",
            "value": "2760"
          },
          {
            "min": "2698",
            "max": "2775",
            "value": "2770"
          },
          {
            "min": "2776",
            "max": "2855",
            "value": "2780"
          },
          {
            "min": "2856",
            "max": "2938",
            "value": "2790"
          },
          {
            "min": "2939",
            "max": "3023",
            "value": "2800"
          },
          {
            "min": "3024",
            "max": "3111",
            "value": "2810"
          },
          {
            "min": "3112",
            "max": "3201",
            "value": "2820"
          },
          {
            "min": "3202",
            "max": "3294",
            "value": "2830"
          },
          {
            "min": "3295",
            "max": "3389",
            "value": "2840"
          },
          {
            "min": "3390",
            "max": "3488",
            "value": "2850"
          },
          {
            "min": "3489",
            "max": "3589",
            "value": "2860"
          },
          {
            "min": "3590",
            "max": "3693",
            "value": "2870"
          },
          {
            "min": "3694",
            "max": "3800",
            "value": "2880"
          },
          {
            "min": "3801",
            "max": "3910",
            "value": "2890"
          },
          {
            "min": "3911",
            "max": "4023",
            "value": "2900"
          },
          {
            "min": "4024",
            "max": "4140",
            "value": "2910"
          },
          {
            "min": "4141",
            "max": "4260",
            "value": "2920"
          },
          {
            "min": "4261",
            "max": "4383",
            "value": "2930"
          },
          {
            "min": "4384",
            "max": "4511",
            "value": "2940"
          },
          {
            "min": "4512",
            "max": "4641",
            "value": "2950"
          },
          {
            "min": "4642",
            "max": "4776",
            "value": "2960"
          },
          {
            "min": "4777",
            "max": "4914",
            "value": "2970"
          },
          {
            "min": "4915",
            "max": "5057",
            "value": "2980"
          },
          {
            "min": "5058",
            "max": "5203",
            "value": "2990"
          },
          {
            "min": "5204",
            "max": "5354",
            "value": "3000"
          },
          {
            "min": "5355",
            "max": "5509",
            "value": "3010"
          },
          {
            "min": "5510",
            "max": "5669",
            "value": "3020"
          },
          {
            "min": "5670",
            "max": "5833",
            "value": "3030"
          },
          {
            "min": "5834",
            "max": "6002",
            "value": "3040"
          },
          {
            "min": "6003",
            "max": "6176",
            "value": "3050"
          },
          {
            "min": "6177",
            "max": "6355",
            "value": "3060"
          },
          {
            "min": "6356",
            "max": "6540",
            "value": "3070"
          },
          {
            "min": "6541",
            "max": "6729",
            "value": "3080"
          },
          {
            "min": "6730",
            "max": "6924",
            "value": "3090"
          },
          {
            "min": "6925",
            "max": "7125",
            "value": "3100"
          },
          {
            "min": "7126",
            "max": "7331",
            "value": "3110"
          },
          {
            "min": "7332",
            "max": "7544",
            "value": "3120"
          },
          {
            "min": "7545",
            "max": "7763",
            "value": "3130"
          },
          {
            "min": "7764",
            "max": "7988",
            "value": "3140"
          },
          {
            "min": "7989",
            "max": "8219",
            "value": "3150"
          },
          {
            "min": "8220",
            "max": "8457",
            "value": "3160"
          },
          {
            "min": "8458",
            "max": "8703",
            "value": "3170"
          },
          {
            "min": "8704",
            "max": "8955",
            "value": "3180"
          },
          {
            "min": "8956",
            "max": "9214",
            "value": "3190"
          },
          {
            "min": "9215",
            "max": "9481",
            "value": "3200"
          },
          {
            "min": "9482",
            "max": "9756",
            "value": "3210"
          },
          {
            "min": "9757",
            "max": "10039",
            "value": "3220"
          },
          {
            "min": "10040",
            "max": "10330",
            "value": "3230"
          },
          {
            "min": "10331",
            "max": "10629",
            "value": "3240"
          },
          {
            "min": "10630",
            "max": "10938",
            "value": "3250"
          },
          {
            "min": "10939",
            "max": "11255",
            "value": "3260"
          },
          {
            "min": "11256",
            "max": "11581",
            "value": "3270"
          },
          {
            "min": "11582",
            "max": "11916",
            "value": "3280"
          },
          {
            "min": "11917",
            "max": "12262",
            "value": "3290"
          },
          {
            "min": "12263",
            "max": "12617",
            "value": "3300"
          },
          {
            "min": "12618",
            "max": "12983",
            "value": "3310"
          },
          {
            "min": "12984",
            "max": "13359",
            "value": "3320"
          },
          {
            "min": "13360",
            "max": "13746",
            "value": "3330"
          },
          {
            "min": "13747",
            "max": "14145",
            "value": "3340"
          },
          {
            "min": "14146",
            "max": "14555",
            "value": "3350"
          },
          {
            "min": "14556",
            "max": "14977",
            "value": "3360"
          },
          {
            "min": "14978",
            "max": "15411",
            "value": "3370"
          },
          {
            "min": "15412",
            "max": "15857",
            "value": "3380"
          },
          {
            "min": "15858",
            "max": "16317",
            "value": "3390"
          },
          {
            "min": "16318",
            "max": "16790",
            "value": "3400"
          },
          {
            "min": "16791",
            "max": "17277",
            "value": "3410"
          },
          {
            "min": "17278",
            "max": "17777",
            "value": "3420"
          },
          {
            "min": "17778",
            "max": "18293",
            "value": "3430"
          },
          {
            "min": "18294",
            "max": "18823",
            "value": "3440"
          },
          {
            "min": "18824",
            "max": "19368",
            "value": "3450"
          },
          {
            "min": "19369",
            "max": "19930",
            "value": "3460"
          },
          {
            "min": "19931",
            "max": "20508",
            "value": "3470"
          },
          {
            "min": "20509",
            "max": "21102",
            "value": "3480"
          },
          {
            "min": "21103",
            "max": "21714",
            "value": "3490"
          },
          {
            "min": "21715",
            "max": "22343",
            "value": "3500"
          },
          {
            "min": "22344",
            "max": "22990",
            "value": "3510"
          },
          {
            "min": "22991",
            "max": "23657",
            "value": "3520"
          },
          {
            "min": "23658",
            "max": "24343",
            "value": "3530"
          },
          {
            "min": "24344",
            "max": "25048",
            "value": "3540"
          },
          {
            "min": "25049",
            "max": "25774",
            "value": "3550"
          },
          {
            "min": "25775",
            "max": "26521",
            "value": "3560"
          },
          {
            "min": "26522",
            "max": "27290",
            "value": "3570"
          },
          {
            "min": "27291",
            "max": "28081",
            "value": "3580"
          },
          {
            "min": "28082",
            "max": "28895",
            "value": "3590"
          },
          {
            "min": "28896",
            "max": "29732",
            "value": "3600"
          },
          {
            "min": "29733",
            "max": "30594",
            "value": "3610"
          },
          {
            "min": "30595",
            "max": "31481",
            "value": "3620"
          },
          {
            "min": "31482",
            "max": "32393",
            "value": "3630"
          },
          {
            "min": "32394",
            "max": "33332",
            "value": "3640"
          },
          {
            "min": "33333",
            "max": "34298",
            "value": "3650"
          },
          {
            "min": "34299",
            "max": "35292",
            "value": "3660"
          },
          {
            "min": "35293",
            "max": "36315",
            "value": "3670"
          },
          {
            "min": "36316",
            "max": "37368",
            "value": "3680"
          },
          {
            "min": "37369",
            "max": "38451",
            "value": "3690"
          },
          {
            "min": "38452",
            "max": "39565",
            "value": "3700"
          },
          {
            "min": "39566",
            "max": "40712",
            "value": "3710"
          },
          {
            "min": "40713",
            "max": "41892",
            "value": "3720"
          },
          {
            "min": "41893",
            "max": "43106",
            "value": "3730"
          },
          {
            "min": "43107",
            "max": "44355",
            "value": "3740"
          },
          {
            "min": "44356",
            "max": "45641",
            "value": "3750"
          },
          {
            "min": "45642",
            "max": "46964",
            "value": "3760"
          },
          {
            "min": "46965",
            "max": "48325",
            "value": "3770"
          },
          {
            "min": "48326",
            "max": "49726",
            "value": "3780"
          },
          {
            "min": "49727",
            "max": "51167",
            "value": "3790"
          },
          {
            "min": "51168",
            "max": "52650",
            "value": "3800"
          },
          {
            "min": "52651",
            "max": "54176",
            "value": "3810"
          },
          {
            "min": "54177",
            "max": "55746",
            "value": "3820"
          },
          {
            "min": "55747",
            "max": "57362",
            "value": "3830"
          },
          {
            "min": "57363",
            "max": "59024",
            "value": "3840"
          },
          {
            "min": "59025",
            "max": "60735",
            "value": "3850"
          },
          {
            "min": "60736",
            "max": "62495",
            "value": "3860"
          },
          {
            "min": "62496",
            "max": "64307",
            "value": "3870"
          },
          {
            "min": "64308",
            "max": "66171",
            "value": "3880"
          },
          {
            "min": "66172",
            "max": "68089",
            "value": "3890"
          },
          {
            "min": "68090",
            "max": "70062",
            "value": "3900"
          },
          {
            "min": "70063",
            "max": "72093",
            "value": "3910"
          },
          {
            "min": "72094",
            "max": "74182",
            "value": "3920"
          },
          {
            "min": "74183",
            "max": "76332",
            "value": "3930"
          },
          {
            "min": "76333",
            "max": "78545",
            "value": "3940"
          },
          {
            "min": "78546",
            "max": "80821",
            "value": "3950"
          },
          {
            "min": "80822",
            "max": "83164",
            "value": "3960"
          },
          {
            "min": "83165",
            "max": "85574",
            "value": "3970"
          },
          {
            "min": "85575",
            "max": "88054",
            "value": "3980"
          },
          {
            "min": "88055",
            "max": "90606",
            "value": "3990"
          },
          {
            "min": "90607",
            "max": "93233",
            "value": "4000"
          },
          {
            "min": "93234",
            "max": "95935",
            "value": "4010"
          },
          {
            "min": "95936",
            "max": "98715",
            "value": "4020"
          },
          {
            "min": "98716",
            "max": "101576",
            "value": "4030"
          },
          {
            "min": "101577",
            "max": "104520",
            "value": "4040"
          },
          {
            "min": "104521",
            "max": "107550",
            "value": "4050"
          },
          {
            "min": "107551",
            "max": "110667",
            "value": "4060"
          },
          {
            "min": "110668",
            "max": "113875",
            "value": "4070"
          },
          {
            "min": "113876",
            "max": "117175",
            "value": "4080"
          },
          {
            "min": "117176",
            "max": "120571",
            "value": "4090"
          },
          {
            "min": "120572",
            "max": "124066",
            "value": "4100"
          },
          {
            "min": "124067",
            "max": "127662",
            "value": "4110"
          },
          {
            "min": "127663",
            "max": "131362",
            "value": "4120"
          },
          {
            "min": "131363",
            "max": "135169",
            "value": "4130"
          },
          {
            "min": "135170",
            "max": "139087",
            "value": "4140"
          },
          {
            "min": "139088",
            "max": "143118",
            "value": "4150"
          },
          {
            "min": "143119",
            "max": "147266",
            "value": "4160"
          },
          {
            "min": "147267",
            "max": "151534",
            "value": "4170"
          },
          {
            "min": "151535",
            "max": "155926",
            "value": "4180"
          },
          {
            "min": "155927",
            "max": "160446",
            "value": "4190"
          },
          {
            "min": "160447",
            "max": "165096",
            "value": "4200"
          },
          {
            "min": "165097",
            "max": "169881",
            "value": "4210"
          },
          {
            "min": "169882",
            "max": "174805",
            "value": "4220"
          },
          {
            "min": "174806",
            "max": "179871",
            "value": "4230"
          },
          {
            "min": "179872",
            "max": "185085",
            "value": "4240"
          },
          {
            "min": "185086",
            "max": "190449",
            "value": "4250"
          },
          {
            "min": "190450",
            "max": "195969",
            "value": "4260"
          },
          {
            "min": "195970",
            "max": "201649",
            "value": "4270"
          },
          {
            "min": "201650",
            "max": "207493",
            "value": "4280"
          },
          {
            "min": "207494",
            "max": "213507",
            "value": "4290"
          },
          {
            "min": "213508",
            "max": "219695",
            "value": "4300"
          },
          {
            "min": "219696",
            "max": "226063",
            "value": "4310"
          },
          {
            "min": "226064",
            "max": "232615",
            "value": "4320"
          },
          {
            "min": "232616",
            "max": "239357",
            "value": "4330"
          },
          {
            "min": "239358",
            "max": "246295",
            "value": "4340"
          },
          {
            "min": "246296",
            "max": "253433",
            "value": "4350"
          },
          {
            "min": "253434",
            "max": "260778",
            "value": "4360"
          },
          {
            "min": "260779",
            "max": "268337",
            "value": "4370"
          },
          {
            "min": "268338",
            "max": "276114",
            "value": "4380"
          },
          {
            "min": "276115",
            "max": "284117",
            "value": "4390"
          },
          {
            "min": "284118",
            "max": "292352",
            "value": "4400"
          },
          {
            "min": "292353",
            "max": "300825",
            "value": "4410"
          },
          {
            "min": "300826",
            "max": "309544",
            "value": "4420"
          },
          {
            "min": "309545",
            "max": "318516",
            "value": "4430"
          },
          {
            "min": "318517",
            "max": "327747",
            "value": "4440"
          },
          {
            "min": "327748",
            "max": "337247",
            "value": "4450"
          },
          {
            "min": "337248",
            "max": "347021",
            "value": "4460"
          },
          {
            "min": "347022",
            "max": "357079",
            "value": "4470"
          },
          {
            "min": "357080",
            "max": "367429",
            "value": "4480"
          },
          {
            "min": "367430",
            "max": "378078",
            "value": "4490"
          },
          {
            "min": "378079",
            "max": "389036",
            "value": "4500"
          },
          {
            "min": "389037",
            "max": "400312",
            "value": "4510"
          },
          {
            "min": "400313",
            "max": "411914",
            "value": "4520"
          },
          {
            "min": "411915",
            "max": "423853",
            "value": "4530"
          },
          {
            "min": "423854",
            "max": "436138",
            "value": "4540"
          },
          {
            "min": "436139",
            "max": "448778",
            "value": "4550"
          },
          {
            "min": "448779",
            "max": "461786",
            "value": "4560"
          },
          {
            "min": "461787",
            "max": "475170",
            "value": "4570"
          },
          {
            "min": "475171",
            "max": "488942",
            "value": "4580"
          },
          {
            "min": "488943",
            "max": "503113",
            "value": "4590"
          },
          {
            "min": "503114",
            "max": "517695",
            "value": "4600"
          },
          {
            "min": "517696",
            "max": "532700",
            "value": "4610"
          },
          {
            "min": "532701",
            "max": "548139",
            "value": "4620"
          },
          {
            "min": "548140",
            "max": "564026",
            "value": "4630"
          },
          {
            "min": "564027",
            "max": "580374",
            "value": "4640"
          },
          {
            "min": "580375",
            "max": "597195",
            "value": "4650"
          },
          {
            "min": "597196",
            "max": "614504",
            "value": "4660"
          },
          {
            "min": "614505",
            "max": "632314",
            "value": "4670"
          },
          {
            "min": "632315",
            "max": "650641",
            "value": "4680"
          },
          {
            "min": "650642",
            "max": "669499",
            "value": "4690"
          },
          {
            "min": "669500",
            "max": "688903",
            "value": "4700"
          },
          {
            "min": "688904",
            "max": "708870",
            "value": "4710"
          },
          {
            "min": "708871",
            "max": "729416",
            "value": "4720"
          },
          {
            "min": "729417",
            "max": "750557",
            "value": "4730"
          },
          {
            "min": "750558",
            "max": "772311",
            "value": "4740"
          },
          {
            "min": "772312",
            "max": "794695",
            "value": "4750"
          },
          {
            "min": "794696",
            "max": "817728",
            "value": "4760"
          },
          {
            "min": "817729",
            "max": "841429",
            "value": "4770"
          },
          {
            "min": "841430",
            "max": "865816",
            "value": "4780"
          },
          {
            "min": "865817",
            "max": "890911",
            "value": "4790"
          },
          {
            "min": "890912",
            "max": "916732",
            "value": "4800"
          },
          {
            "min": "916733",
            "max": "943303",
            "value": "4810"
          },
          {
            "min": "943304",
            "max": "970643",
            "value": "4820"
          },
          {
            "min": "970644",
            "max": "998775",
            "value": "4830"
          },
          {
            "min": "998776",
            "max": "1027723",
            "value": "4840"
          },
          {
            "min": "1027724",
            "max": "1057510",
            "value": "4850"
          },
          {
            "min": "1057511",
            "max": "1088161",
            "value": "4860"
          },
          {
            "min": "1088162",
            "max": "1119700",
            "value": "4870"
          },
          {
            "min": "1119701",
            "max": "1152152",
            "value": "4880"
          },
          {
            "min": "1152153",
            "max": "1185546",
            "value": "4890"
          },
          {
            "min": "1185547",
            "max": "1219907",
            "value": "4900"
          },
          {
            "min": "1219908",
            "max": "1255264",
            "value": "4910"
          },
          {
            "min": "1255265",
            "max": "1291646",
            "value": "4920"
          },
          {
            "min": "1291647",
            "max": "1329083",
            "value": "4930"
          },
          {
            "min": "1329084",
            "max": "1367604",
            "value": "4940"
          },
          {
            "min": "1367605",
            "max": "1407242",
            "value": "4950"
          },
          {
            "min": "1407243",
            "max": "1448029",
            "value": "4960"
          },
          {
            "min": "1448030",
            "max": "1489998",
            "value": "4970"
          },
          {
            "min": "1489999",
            "max": "1533183",
            "value": "4980"
          },
          {
            "min": "1533184",
            "max": "1577620",
            "value": "4990"
          },
          {
            "min": "1577621",
            "max": "1623345",
            "value": "5000"
          },
          {
            "min": "1623346",
            "max": "1670396",
            "value": "5010"
          },
          {
            "min": "1670397",
            "max": "1718810",
            "value": "5020"
          },
          {
            "min": "1718811",
            "max": "1768627",
            "value": "5030"
          },
          {
            "min": "1768628",
            "max": "1819888",
            "value": "5040"
          },
          {
            "min": "1819889",
            "max": "1872635",
            "value": "5050"
          },
          {
            "min": "1872636",
            "max": "1926910",
            "value": "5060"
          },
          {
            "min": "1926911",
            "max": "1982759",
            "value": "5070"
          },
          {
            "min": "1982760",
            "max": "2040226",
            "value": "5080"
          },
          {
            "min": "2040227",
            "max": "2099359",
            "value": "5090"
          },
          {
            "min": "2099360",
            "max": "2160206",
            "value": "5100"
          },
          {
            "min": "2160207",
            "max": "2222816",
            "value": "5110"
          },
          {
            "min": "2222817",
            "max": "2287241",
            "value": "5120"
          },
          {
            "min": "2287242",
            "max": "2353533",
            "value": "5130"
          },
          {
            "min": "2353534",
            "max": "2421747",
            "value": "5140"
          },
          {
            "min": "2421748",
            "max": "2491938",
            "value": "5150"
          },
          {
            "min": "2491939",
            "max": "2564163",
            "value": "5160"
          },
          {
            "min": "2564164",
            "max": "2638481",
            "value": "5170"
          },
          {
            "min": "2638482",
            "max": "2714954",
            "value": "5180"
          },
          {
            "min": "2714955",
            "max": "2793643",
            "value": "5190"
          },
          {
            "min": "2793644",
            "max": "2874612",
            "value": "5200"
          },
          {
            "min": "2874613",
            "max": "2957929",
            "value": "5210"
          },
          {
            "min": "2957930",
            "max": "3043660",
            "value": "5220"
          },
          {
            "min": "3043661",
            "max": "3131876",
            "value": "5230"
          },
          {
            "min": "3131877",
            "max": "3222649",
            "value": "5240"
          },
          {
            "min": "3222650",
            "max": "3316052",
            "value": "5250"
          },
          {
            "min": "3316053",
            "max": "3412163",
            "value": "5260"
          },
          {
            "min": "3412164",
            "max": "3511060",
            "value": "5270"
          },
          {
            "min": "3511061",
            "max": "3612822",
            "value": "5280"
          },
          {
            "min": "3612823",
            "max": "3717535",
            "value": "5290"
          },
          {
            "min": "3717536",
            "max": "3825282",
            "value": "5300"
          },
          {
            "min": "3825283",
            "max": "3936152",
            "value": "5310"
          },
          {
            "min": "3936153",
            "max": "4050236",
            "value": "5320"
          },
          {
            "min": "4050237",
            "max": "4167626",
            "value": "5330"
          },
          {
            "min": "4167627",
            "max": "4288418",
            "value": "5340"
          },
          {
            "min": "4288419",
            "max": "4412711",
            "value": "5350"
          },
          {
            "min": "4412712",
            "max": "4540607",
            "value": "5360"
          },
          {
            "min": "4540608",
            "max": "4672210",
            "value": "5370"
          },
          {
            "min": "4672211",
            "max": "4807627",
            "value": "5380"
          },
          {
            "min": "4807628",
            "max": "4946969",
            "value": "5390"
          },
          {
            "min": "4946970",
            "max": "5090349",
            "value": "5400"
          },
          {
            "min": "5090350",
            "max": "5237886",
            "value": "5410"
          },
          {
            "min": "5237887",
            "max": "5389698",
            "value": "5420"
          },
          {
            "min": "5389699",
            "max": "5545910",
            "value": "5430"
          },
          {
            "min": "5545911",
            "max": "5706650",
            "value": "5440"
          },
          {
            "min": "5706651",
            "max": "5872049",
            "value": "5450"
          },
          {
            "min": "5872050",
            "max": "5999994",
            "value": "5460"
          }
        ],
        "professional": [
          {
            "min": "1",
            "max": "1",
            "value": "0"
          },
          {
            "min": "2",
            "max": "2",
            "value": "280"
          },
          {
            "min": "3",
            "max": "3",
            "value": "440"
          },
          {
            "min": "4",
            "max": "4",
            "value": "550"
          },
          {
            "min": "5",
            "max": "5",
            "value": "640"
          },
          {
            "min": "6",
            "max": "6",
            "value": "720"
          },
          {
            "min": "7",
            "max": "7",
            "value": "780"
          },
          {
            "min": "8",
            "max": "8",
            "value": "830"
          },
          {
            "min": "9",
            "max": "9",
            "value": "880"
          },
          {
            "min": "10",
            "max": "10",
            "value": "920"
          },
          {
            "min": "11",
            "max": "11",
            "value": "960"
          },
          {
            "min": "12",
            "max": "12",
            "value": "990"
          },
          {
            "min": "13",
            "max": "13",
            "value": "1030"
          },
          {
            "min": "14",
            "max": "14",
            "value": "1060"
          },
          {
            "min": "15",
            "max": "15",
            "value": "1080"
          },
          {
            "min": "16",
            "max": "16",
            "value": "1110"
          },
          {
            "min": "17",
            "max": "17",
            "value": "1130"
          },
          {
            "min": "18",
            "max": "18",
            "value": "1160"
          },
          {
            "min": "19",
            "max": "19",
            "value": "1180"
          },
          {
            "min": "20",
            "max": "20",
            "value": "1200"
          },
          {
            "min": "21",
            "max": "21",
            "value": "1220"
          },
          {
            "min": "22",
            "max": "22",
            "value": "1240"
          },
          {
            "min": "23",
            "max": "23",
            "value": "1250"
          },
          {
            "min": "24",
            "max": "24",
            "value": "1270"
          },
          {
            "min": "25",
            "max": "25",
            "value": "1290"
          },
          {
            "min": "26",
            "max": "26",
            "value": "1300"
          },
          {
            "min": "27",
            "max": "27",
            "value": "1320"
          },
          {
            "min": "28",
            "max": "28",
            "value": "1330"
          },
          {
            "min": "29",
            "max": "29",
            "value": "1350"
          },
          {
            "min": "30",
            "max": "30",
            "value": "1360"
          },
          {
            "min": "31",
            "max": "31",
            "value": "1370"
          },
          {
            "min": "32",
            "max": "32",
            "value": "1390"
          },
          {
            "min": "33",
            "max": "33",
            "value": "1400"
          },
          {
            "min": "34",
            "max": "34",
            "value": "1410"
          },
          {
            "min": "35",
            "max": "35",
            "value": "1420"
          },
          {
            "min": "36",
            "max": "36",
            "value": "1430"
          },
          {
            "min": "37",
            "max": "37",
            "value": "1440"
          },
          {
            "min": "38",
            "max": "38",
            "value": "1460"
          },
          {
            "min": "39",
            "max": "39",
            "value": "1470"
          },
          {
            "min": "40",
            "max": "40",
            "value": "1480"
          },
          {
            "min": "41",
            "max": "41",
            "value": "1490"
          },
          {
            "min": "42",
            "max": "43",
            "value": "1500"
          },
          {
            "min": "44",
            "max": "44",
            "value": "1510"
          },
          {
            "min": "45",
            "max": "45",
            "value": "1520"
          },
          {
            "min": "46",
            "max": "46",
            "value": "1530"
          },
          {
            "min": "47",
            "max": "47",
            "value": "1540"
          },
          {
            "min": "48",
            "max": "48",
            "value": "1550"
          },
          {
            "min": "49",
            "max": "50",
            "value": "1560"
          },
          {
            "min": "51",
            "max": "51",
            "value": "1570"
          },
          {
            "min": "52",
            "max": "52",
            "value": "1580"
          },
          {
            "min": "53",
            "max": "53",
            "value": "1590"
          },
          {
            "min": "54",
            "max": "55",
            "value": "1600"
          },
          {
            "min": "56",
            "max": "56",
            "value": "1610"
          },
          {
            "min": "57",
            "max": "58",
            "value": "1620"
          },
          {
            "min": "59",
            "max": "59",
            "value": "1630"
          },
          {
            "min": "60",
            "max": "61",
            "value": "1640"
          },
          {
            "min": "62",
            "max": "62",
            "value": "1650"
          },
          {
            "min": "63",
            "max": "64",
            "value": "1660"
          },
          {
            "min": "65",
            "max": "65",
            "value": "1670"
          },
          {
            "min": "66",
            "max": "67",
            "value": "1680"
          },
          {
            "min": "68",
            "max": "69",
            "value": "1690"
          },
          {
            "min": "70",
            "max": "70",
            "value": "1700"
          },
          {
            "min": "71",
            "max": "72",
            "value": "1710"
          },
          {
            "min": "73",
            "max": "74",
            "value": "1720"
          },
          {
            "min": "75",
            "max": "76",
            "value": "1730"
          },
          {
            "min": "77",
            "max": "78",
            "value": "1740"
          },
          {
            "min": "79",
            "max": "80",
            "value": "1750"
          },
          {
            "min": "81",
            "max": "82",
            "value": "1760"
          },
          {
            "min": "83",
            "max": "84",
            "value": "1770"
          },
          {
            "min": "85",
            "max": "86",
            "value": "1780"
          },
          {
            "min": "87",
            "max": "88",
            "value": "1790"
          },
          {
            "min": "89",
            "max": "91",
            "value": "1800"
          },
          {
            "min": "92",
            "max": "93",
            "value": "1810"
          },
          {
            "min": "94",
            "max": "95",
            "value": "1820"
          },
          {
            "min": "96",
            "max": "98",
            "value": "1830"
          },
          {
            "min": "99",
            "max": "100",
            "value": "1840"
          },
          {
            "min": "101",
            "max": "103",
            "value": "1850"
          },
          {
            "min": "104",
            "max": "105",
            "value": "1860"
          },
          {
            "min": "106",
            "max": "108",
            "value": "1870"
          },
          {
            "min": "109",
            "max": "111",
            "value": "1880"
          },
          {
            "min": "112",
            "max": "114",
            "value": "1890"
          },
          {
            "min": "115",
            "max": "117",
            "value": "1900"
          },
          {
            "min": "118",
            "max": "120",
            "value": "1910"
          },
          {
            "min": "121",
            "max": "123",
            "value": "1920"
          },
          {
            "min": "124",
            "max": "126",
            "value": "1930"
          },
          {
            "min": "127",
            "max": "129",
            "value": "1940"
          },
          {
            "min": "130",
            "max": "132",
            "value": "1950"
          },
          {
            "min": "133",
            "max": "135",
            "value": "1960"
          },
          {
            "min": "136",
            "max": "139",
            "value": "1970"
          },
          {
            "min": "140",
            "max": "142",
            "value": "1980"
          },
          {
            "min": "143",
            "max": "146",
            "value": "1990"
          },
          {
            "min": "147",
            "max": "150",
            "value": "2000"
          },
          {
            "min": "151",
            "max": "154",
            "value": "2010"
          },
          {
            "min": "155",
            "max": "157",
            "value": "2020"
          },
          {
            "min": "158",
            "max": "161",
            "value": "2030"
          },
          {
            "min": "162",
            "max": "166",
            "value": "2040"
          },
          {
            "min": "167",
            "max": "170",
            "value": "2050"
          },
          {
            "min": "171",
            "max": "174",
            "value": "2060"
          },
          {
            "min": "175",
            "max": "179",
            "value": "2070"
          },
          {
            "min": "180",
            "max": "183",
            "value": "2080"
          },
          {
            "min": "184",
            "max": "188",
            "value": "2090"
          },
          {
            "min": "189",
            "max": "192",
            "value": "2100"
          },
          {
            "min": "193",
            "max": "197",
            "value": "2110"
          },
          {
            "min": "198",
            "max": "202",
            "value": "2120"
          },
          {
            "min": "203",
            "max": "207",
            "value": "2130"
          },
          {
            "min": "208",
            "max": "213",
            "value": "2140"
          },
          {
            "min": "214",
            "max": "218",
            "value": "2150"
          },
          {
            "min": "219",
            "max": "224",
            "value": "2160"
          },
          {
            "min": "225",
            "max": "229",
            "value": "2170"
          },
          {
            "min": "230",
            "max": "235",
            "value": "2180"
          },
          {
            "min": "236",
            "max": "241",
            "value": "2190"
          },
          {
            "min": "242",
            "max": "247",
            "value": "2200"
          },
          {
            "min": "248",
            "max": "254",
            "value": "2210"
          },
          {
            "min": "255",
            "max": "260",
            "value": "2220"
          },
          {
            "min": "261",
            "max": "267",
            "value": "2230"
          },
          {
            "min": "268",
            "max": "273",
            "value": "2240"
          },
          {
            "min": "274",
            "max": "280",
            "value": "2250"
          },
          {
            "min": "281",
            "max": "287",
            "value": "2260"
          },
          {
            "min": "288",
            "max": "295",
            "value": "2270"
          },
          {
            "min": "296",
            "max": "302",
            "value": "2280"
          },
          {
            "min": "303",
            "max": "310",
            "value": "2290"
          },
          {
            "min": "311",
            "max": "318",
            "value": "2300"
          },
          {
            "min": "319",
            "max": "326",
            "value": "2310"
          },
          {
            "min": "327",
            "max": "334",
            "value": "2320"
          },
          {
            "min": "335",
            "max": "342",
            "value": "2330"
          },
          {
            "min": "343",
            "max": "351",
            "value": "2340"
          },
          {
            "min": "352",
            "max": "360",
            "value": "2350"
          },
          {
            "min": "361",
            "max": "369",
            "value": "2360"
          },
          {
            "min": "370",
            "max": "378",
            "value": "2370"
          },
          {
            "min": "379",
            "max": "388",
            "value": "2380"
          },
          {
            "min": "389",
            "max": "398",
            "value": "2390"
          },
          {
            "min": "399",
            "max": "408",
            "value": "2400"
          },
          {
            "min": "409",
            "max": "418",
            "value": "2410"
          },
          {
            "min": "419",
            "max": "429",
            "value": "2420"
          },
          {
            "min": "430",
            "max": "440",
            "value": "2430"
          },
          {
            "min": "441",
            "max": "451",
            "value": "2440"
          },
          {
            "min": "452",
            "max": "462",
            "value": "2450"
          },
          {
            "min": "463",
            "max": "474",
            "value": "2460"
          },
          {
            "min": "475",
            "max": "486",
            "value": "2470"
          },
          {
            "min": "487",
            "max": "498",
            "value": "2480"
          },
          {
            "min": "499",
            "max": "511",
            "value": "2490"
          },
          {
            "min": "512",
            "max": "524",
            "value": "2500"
          },
          {
            "min": "525",
            "max": "537",
            "value": "2510"
          },
          {
            "min": "538",
            "max": "551",
            "value": "2520"
          },
          {
            "min": "552",
            "max": "565",
            "value": "2530"
          },
          {
            "min": "566",
            "max": "579",
            "value": "2540"
          },
          {
            "min": "580",
            "max": "594",
            "value": "2550"
          },
          {
            "min": "595",
            "max": "609",
            "value": "2560"
          },
          {
            "min": "610",
            "max": "624",
            "value": "2570"
          },
          {
            "min": "625",
            "max": "640",
            "value": "2580"
          },
          {
            "min": "641",
            "max": "656",
            "value": "2590"
          },
          {
            "min": "657",
            "max": "673",
            "value": "2600"
          },
          {
            "min": "674",
            "max": "690",
            "value": "2610"
          },
          {
            "min": "691",
            "max": "708",
            "value": "2620"
          },
          {
            "min": "709",
            "max": "725",
            "value": "2630"
          },
          {
            "min": "726",
            "max": "744",
            "value": "2640"
          },
          {
            "min": "745",
            "max": "763",
            "value": "2650"
          },
          {
            "min": "764",
            "max": "782",
            "value": "2660"
          },
          {
            "min": "783",
            "max": "802",
            "value": "2670"
          },
          {
            "min": "803",
            "max": "822",
            "value": "2680"
          },
          {
            "min": "823",
            "max": "843",
            "value": "2690"
          },
          {
            "min": "844",
            "max": "864",
            "value": "2700"
          },
          {
            "min": "865",
            "max": "886",
            "value": "2710"
          },
          {
            "min": "887",
            "max": "909",
            "value": "2720"
          },
          {
            "min": "910",
            "max": "932",
            "value": "2730"
          },
          {
            "min": "933",
            "max": "955",
            "value": "2740"
          },
          {
            "min": "956",
            "max": "979",
            "value": "2750"
          },
          {
            "min": "980",
            "max": "1004",
            "value": "2760"
          },
          {
            "min": "1005",
            "max": "1030",
            "value": "2770"
          },
          {
            "min": "1031",
            "max": "1056",
            "value": "2780"
          },
          {
            "min": "1057",
            "max": "1083",
            "value": "2790"
          },
          {
            "min": "1084",
            "max": "1110",
            "value": "2800"
          },
          {
            "min": "1111",
            "max": "1138",
            "value": "2810"
          },
          {
            "min": "1139",
            "max": "1167",
            "value": "2820"
          },
          {
            "min": "1168",
            "max": "1196",
            "value": "2830"
          },
          {
            "min": "1197",
            "max": "1227",
            "value": "2840"
          },
          {
            "min": "1228",
            "max": "1258",
            "value": "2850"
          },
          {
            "min": "1259",
            "max": "1290",
            "value": "2860"
          },
          {
            "min": "1291",
            "max": "1322",
            "value": "2870"
          },
          {
            "min": "1323",
            "max": "1356",
            "value": "2880"
          },
          {
            "min": "1357",
            "max": "1390",
            "value": "2890"
          },
          {
            "min": "1391",
            "max": "1425",
            "value": "2900"
          },
          {
            "min": "1426",
            "max": "1461",
            "value": "2910"
          },
          {
            "min": "1462",
            "max": "1498",
            "value": "2920"
          },
          {
            "min": "1499",
            "max": "1536",
            "value": "2930"
          },
          {
            "min": "1537",
            "max": "1575",
            "value": "2940"
          },
          {
            "min": "1576",
            "max": "1615",
            "value": "2950"
          },
          {
            "min": "1616",
            "max": "1656",
            "value": "2960"
          },
          {
            "min": "1657",
            "max": "1698",
            "value": "2970"
          },
          {
            "min": "1699",
            "max": "1741",
            "value": "2980"
          },
          {
            "min": "1742",
            "max": "1785",
            "value": "2990"
          },
          {
            "min": "1786",
            "max": "1830",
            "value": "3000"
          },
          {
            "min": "1831",
            "max": "1877",
            "value": "3010"
          },
          {
            "min": "1878",
            "max": "1924",
            "value": "3020"
          },
          {
            "min": "1925",
            "max": "1973",
            "value": "3030"
          },
          {
            "min": "1974",
            "max": "2023",
            "value": "3040"
          },
          {
            "min": "2024",
            "max": "2074",
            "value": "3050"
          },
          {
            "min": "2075",
            "max": "2127",
            "value": "3060"
          },
          {
            "min": "2128",
            "max": "2180",
            "value": "3070"
          },
          {
            "min": "2181",
            "max": "2236",
            "value": "3080"
          },
          {
            "min": "2237",
            "max": "2292",
            "value": "3090"
          },
          {
            "min": "2293",
            "max": "2350",
            "value": "3100"
          },
          {
            "min": "2351",
            "max": "2410",
            "value": "3110"
          },
          {
            "min": "2411",
            "max": "2471",
            "value": "3120"
          },
          {
            "min": "2472",
            "max": "2533",
            "value": "3130"
          },
          {
            "min": "2534",
            "max": "2598",
            "value": "3140"
          },
          {
            "min": "2599",
            "max": "2663",
            "value": "3150"
          },
          {
            "min": "2664",
            "max": "2731",
            "value": "3160"
          },
          {
            "min": "2732",
            "max": "2800",
            "value": "3170"
          },
          {
            "min": "2801",
            "max": "2871",
            "value": "3180"
          },
          {
            "min": "2872",
            "max": "2943",
            "value": "3190"
          },
          {
            "min": "2944",
            "max": "3018",
            "value": "3200"
          },
          {
            "min": "3019",
            "max": "3094",
            "value": "3210"
          },
          {
            "min": "3095",
            "max": "3173",
            "value": "3220"
          },
          {
            "min": "3174",
            "max": "3253",
            "value": "3230"
          },
          {
            "min": "3254",
            "max": "3335",
            "value": "3240"
          },
          {
            "min": "3336",
            "max": "3420",
            "value": "3250"
          },
          {
            "min": "3421",
            "max": "3506",
            "value": "3260"
          },
          {
            "min": "3507",
            "max": "3595",
            "value": "3270"
          },
          {
            "min": "3596",
            "max": "3686",
            "value": "3280"
          },
          {
            "min": "3687",
            "max": "3780",
            "value": "3290"
          },
          {
            "min": "3781",
            "max": "3875",
            "value": "3300"
          },
          {
            "min": "3876",
            "max": "3973",
            "value": "3310"
          },
          {
            "min": "3974",
            "max": "4074",
            "value": "3320"
          },
          {
            "min": "4075",
            "max": "4177",
            "value": "3330"
          },
          {
            "min": "4178",
            "max": "4283",
            "value": "3340"
          },
          {
            "min": "4284",
            "max": "4391",
            "value": "3350"
          },
          {
            "min": "4392",
            "max": "4503",
            "value": "3360"
          },
          {
            "min": "4504",
            "max": "4616",
            "value": "3370"
          },
          {
            "min": "4617",
            "max": "4733",
            "value": "3380"
          },
          {
            "min": "4734",
            "max": "4853",
            "value": "3390"
          },
          {
            "min": "4854",
            "max": "4976",
            "value": "3400"
          },
          {
            "min": "4977",
            "max": "5102",
            "value": "3410"
          },
          {
            "min": "5103",
            "max": "5231",
            "value": "3420"
          },
          {
            "min": "5232",
            "max": "5364",
            "value": "3430"
          },
          {
            "min": "5365",
            "max": "5499",
            "value": "3440"
          },
          {
            "min": "5500",
            "max": "5639",
            "value": "3450"
          },
          {
            "min": "5640",
            "max": "5781",
            "value": "3460"
          },
          {
            "min": "5782",
            "max": "5928",
            "value": "3470"
          },
          {
            "min": "5929",
            "max": "6078",
            "value": "3480"
          },
          {
            "min": "6079",
            "max": "6232",
            "value": "3490"
          },
          {
            "min": "6233",
            "max": "6390",
            "value": "3500"
          },
          {
            "min": "6391",
            "max": "6551",
            "value": "3510"
          },
          {
            "min": "6552",
            "max": "6717",
            "value": "3520"
          },
          {
            "min": "6718",
            "max": "6887",
            "value": "3530"
          },
          {
            "min": "6888",
            "max": "7062",
            "value": "3540"
          },
          {
            "min": "7063",
            "max": "7240",
            "value": "3550"
          },
          {
            "min": "7241",
            "max": "7424",
            "value": "3560"
          },
          {
            "min": "7425",
            "max": "7612",
            "value": "3570"
          },
          {
            "min": "7613",
            "max": "7804",
            "value": "3580"
          },
          {
            "min": "7805",
            "max": "8002",
            "value": "3590"
          },
          {
            "min": "8003",
            "max": "8205",
            "value": "3600"
          },
          {
            "min": "8206",
            "max": "8412",
            "value": "3610"
          },
          {
            "min": "8413",
            "max": "8625",
            "value": "3620"
          },
          {
            "min": "8626",
            "max": "8844",
            "value": "3630"
          },
          {
            "min": "8845",
            "max": "9067",
            "value": "3640"
          },
          {
            "min": "9068",
            "max": "9297",
            "value": "3650"
          },
          {
            "min": "9298",
            "max": "9532",
            "value": "3660"
          },
          {
            "min": "9533",
            "max": "9774",
            "value": "3670"
          },
          {
            "min": "9775",
            "max": "10021",
            "value": "3680"
          },
          {
            "min": "10022",
            "max": "10275",
            "value": "3690"
          },
          {
            "min": "10276",
            "max": "10535",
            "value": "3700"
          },
          {
            "min": "10536",
            "max": "10802",
            "value": "3710"
          },
          {
            "min": "10803",
            "max": "11075",
            "value": "3720"
          },
          {
            "min": "11076",
            "max": "11355",
            "value": "3730"
          },
          {
            "min": "11356",
            "max": "11643",
            "value": "3740"
          },
          {
            "min": "11644",
            "max": "11938",
            "value": "3750"
          },
          {
            "min": "11939",
            "max": "12240",
            "value": "3760"
          },
          {
            "min": "12241",
            "max": "12550",
            "value": "3770"
          },
          {
            "min": "12551",
            "max": "12868",
            "value": "3780"
          },
          {
            "min": "12869",
            "max": "13193",
            "value": "3790"
          },
          {
            "min": "13194",
            "max": "13527",
            "value": "3800"
          },
          {
            "min": "13528",
            "max": "13870",
            "value": "3810"
          },
          {
            "min": "13871",
            "max": "14221",
            "value": "3820"
          },
          {
            "min": "14222",
            "max": "14581",
            "value": "3830"
          },
          {
            "min": "14582",
            "max": "14950",
            "value": "3840"
          },
          {
            "min": "14951",
            "max": "15328",
            "value": "3850"
          },
          {
            "min": "15329",
            "max": "15717",
            "value": "3860"
          },
          {
            "min": "15718",
            "max": "16114",
            "value": "3870"
          },
          {
            "min": "16115",
            "max": "16522",
            "value": "3880"
          },
          {
            "min": "16523",
            "max": "16941",
            "value": "3890"
          },
          {
            "min": "16942",
            "max": "17370",
            "value": "3900"
          },
          {
            "min": "17371",
            "max": "17809",
            "value": "3910"
          },
          {
            "min": "17810",
            "max": "18260",
            "value": "3920"
          },
          {
            "min": "18261",
            "max": "18722",
            "value": "3930"
          },
          {
            "min": "18723",
            "max": "19196",
            "value": "3940"
          },
          {
            "min": "19197",
            "max": "19682",
            "value": "3950"
          },
          {
            "min": "19683",
            "max": "20181",
            "value": "3960"
          },
          {
            "min": "20182",
            "max": "20691",
            "value": "3970"
          },
          {
            "min": "20692",
            "max": "21215",
            "value": "3980"
          },
          {
            "min": "21216",
            "max": "21752",
            "value": "3990"
          },
          {
            "min": "21753",
            "max": "22303",
            "value": "4000"
          },
          {
            "min": "22304",
            "max": "22868",
            "value": "4010"
          },
          {
            "min": "22869",
            "max": "23447",
            "value": "4020"
          },
          {
            "min": "23448",
            "max": "24040",
            "value": "4030"
          },
          {
            "min": "24041",
            "max": "24649",
            "value": "4040"
          },
          {
            "min": "24650",
            "max": "25273",
            "value": "4050"
          },
          {
            "min": "25274",
            "max": "25912",
            "value": "4060"
          },
          {
            "min": "25913",
            "max": "26568",
            "value": "4070"
          },
          {
            "min": "26569",
            "max": "27241",
            "value": "4080"
          },
          {
            "min": "27242",
            "max": "27931",
            "value": "4090"
          },
          {
            "min": "27932",
            "max": "28638",
            "value": "4100"
          },
          {
            "min": "28639",
            "max": "29363",
            "value": "4110"
          },
          {
            "min": "29364",
            "max": "30106",
            "value": "4120"
          },
          {
            "min": "30107",
            "max": "30868",
            "value": "4130"
          },
          {
            "min": "30869",
            "max": "31650",
            "value": "4140"
          },
          {
            "min": "31651",
            "max": "32451",
            "value": "4150"
          },
          {
            "min": "32452",
            "max": "33272",
            "value": "4160"
          },
          {
            "min": "33273",
            "max": "34115",
            "value": "4170"
          },
          {
            "min": "34116",
            "max": "34978",
            "value": "4180"
          },
          {
            "min": "34979",
            "max": "35864",
            "value": "4190"
          },
          {
            "min": "35865",
            "max": "36772",
            "value": "4200"
          },
          {
            "min": "36773",
            "max": "37703",
            "value": "4210"
          },
          {
            "min": "37704",
            "max": "38657",
            "value": "4220"
          },
          {
            "min": "38658",
            "max": "39636",
            "value": "4230"
          },
          {
            "min": "39637",
            "max": "40639",
            "value": "4240"
          },
          {
            "min": "40640",
            "max": "41668",
            "value": "4250"
          },
          {
            "min": "41669",
            "max": "42723",
            "value": "4260"
          },
          {
            "min": "42724",
            "max": "43804",
            "value": "4270"
          },
          {
            "min": "43805",
            "max": "44913",
            "value": "4280"
          },
          {
            "min": "44914",
            "max": "46050",
            "value": "4290"
          },
          {
            "min": "46051",
            "max": "47216",
            "value": "4300"
          },
          {
            "min": "47217",
            "max": "48411",
            "value": "4310"
          },
          {
            "min": "48412",
            "max": "49637",
            "value": "4320"
          },
          {
            "min": "49638",
            "max": "50893",
            "value": "4330"
          },
          {
            "min": "50894",
            "max": "52182",
            "value": "4340"
          },
          {
            "min": "52183",
            "max": "53503",
            "value": "4350"
          },
          {
            "min": "53504",
            "max": "54857",
            "value": "4360"
          },
          {
            "min": "54858",
            "max": "56246",
            "value": "4370"
          },
          {
            "min": "56247",
            "max": "57670",
            "value": "4380"
          },
          {
            "min": "57671",
            "max": "59130",
            "value": "4390"
          },
          {
            "min": "59131",
            "max": "60627",
            "value": "4400"
          },
          {
            "min": "60628",
            "max": "62162",
            "value": "4410"
          },
          {
            "min": "62163",
            "max": "63735",
            "value": "4420"
          },
          {
            "min": "63736",
            "max": "65349",
            "value": "4430"
          },
          {
            "min": "65350",
            "max": "67003",
            "value": "4440"
          },
          {
            "min": "67004",
            "max": "68699",
            "value": "4450"
          },
          {
            "min": "68700",
            "max": "70438",
            "value": "4460"
          },
          {
            "min": "70439",
            "max": "72222",
            "value": "4470"
          },
          {
            "min": "72223",
            "max": "74050",
            "value": "4480"
          },
          {
            "min": "74051",
            "max": "75924",
            "value": "4490"
          },
          {
            "min": "75925",
            "max": "77846",
            "value": "4500"
          },
          {
            "min": "77847",
            "max": "79817",
            "value": "4510"
          },
          {
            "min": "79818",
            "max": "81838",
            "value": "4520"
          },
          {
            "min": "81839",
            "max": "83909",
            "value": "4530"
          },
          {
            "min": "83910",
            "max": "86034",
            "value": "4540"
          },
          {
            "min": "86035",
            "max": "88212",
            "value": "4550"
          },
          {
            "min": "88213",
            "max": "90445",
            "value": "4560"
          },
          {
            "min": "90446",
            "max": "92734",
            "value": "4570"
          },
          {
            "min": "92735",
            "max": "95082",
            "value": "4580"
          },
          {
            "min": "95083",
            "max": "97489",
            "value": "4590"
          },
          {
            "min": "97490",
            "max": "99957",
            "value": "4600"
          },
          {
            "min": "99958",
            "max": "102487",
            "value": "4610"
          },
          {
            "min": "102488",
            "max": "105082",
            "value": "4620"
          },
          {
            "min": "105083",
            "max": "107742",
            "value": "4630"
          },
          {
            "min": "107743",
            "max": "110470",
            "value": "4640"
          },
          {
            "min": "110471",
            "max": "113266",
            "value": "4650"
          },
          {
            "min": "113267",
            "max": "116134",
            "value": "4660"
          },
          {
            "min": "116135",
            "max": "119073",
            "value": "4670"
          },
          {
            "min": "119074",
            "max": "122088",
            "value": "4680"
          },
          {
            "min": "122089",
            "max": "125179",
            "value": "4690"
          },
          {
            "min": "125180",
            "max": "128347",
            "value": "4700"
          },
          {
            "min": "128348",
            "max": "131597",
            "value": "4710"
          },
          {
            "min": "131598",
            "max": "134928",
            "value": "4720"
          },
          {
            "min": "134929",
            "max": "138344",
            "value": "4730"
          },
          {
            "min": "138345",
            "max": "141846",
            "value": "4740"
          },
          {
            "min": "141847",
            "max": "145437",
            "value": "4750"
          },
          {
            "min": "145438",
            "max": "149119",
            "value": "4760"
          },
          {
            "min": "149120",
            "max": "152893",
            "value": "4770"
          },
          {
            "min": "152894",
            "max": "156764",
            "value": "4780"
          },
          {
            "min": "156765",
            "max": "160733",
            "value": "4790"
          },
          {
            "min": "160734",
            "max": "164801",
            "value": "4800"
          },
          {
            "min": "164802",
            "max": "168973",
            "value": "4810"
          },
          {
            "min": "168974",
            "max": "173251",
            "value": "4820"
          },
          {
            "min": "173252",
            "max": "177637",
            "value": "4830"
          },
          {
            "min": "177638",
            "max": "182134",
            "value": "4840"
          },
          {
            "min": "182135",
            "max": "186745",
            "value": "4850"
          },
          {
            "min": "186746",
            "max": "191472",
            "value": "4860"
          },
          {
            "min": "191473",
            "max": "196319",
            "value": "4870"
          },
          {
            "min": "196320",
            "max": "201289",
            "value": "4880"
          },
          {
            "min": "201290",
            "max": "206385",
            "value": "4890"
          },
          {
            "min": "206386",
            "max": "211609",
            "value": "4900"
          },
          {
            "min": "211610",
            "max": "216966",
            "value": "4910"
          },
          {
            "min": "216967",
            "max": "222459",
            "value": "4920"
          },
          {
            "min": "222460",
            "max": "228091",
            "value": "4930"
          },
          {
            "min": "228092",
            "max": "233865",
            "value": "4940"
          },
          {
            "min": "233866",
            "max": "239785",
            "value": "4950"
          },
          {
            "min": "239786",
            "max": "245855",
            "value": "4960"
          },
          {
            "min": "245856",
            "max": "252079",
            "value": "4970"
          },
          {
            "min": "252080",
            "max": "258460",
            "value": "4980"
          },
          {
            "min": "258461",
            "max": "265003",
            "value": "4990"
          },
          {
            "min": "265004",
            "max": "271712",
            "value": "5000"
          },
          {
            "min": "271713",
            "max": "278590",
            "value": "5010"
          },
          {
            "min": "278591",
            "max": "285643",
            "value": "5020"
          },
          {
            "min": "285644",
            "max": "292874",
            "value": "5030"
          },
          {
            "min": "292875",
            "max": "300288",
            "value": "5040"
          },
          {
            "min": "300289",
            "max": "307890",
            "value": "5050"
          },
          {
            "min": "307891",
            "max": "315684",
            "value": "5060"
          },
          {
            "min": "315685",
            "max": "323676",
            "value": "5070"
          },
          {
            "min": "323677",
            "max": "331870",
            "value": "5080"
          },
          {
            "min": "331871",
            "max": "340271",
            "value": "5090"
          },
          {
            "min": "340272",
            "max": "348885",
            "value": "5100"
          },
          {
            "min": "348886",
            "max": "357717",
            "value": "5110"
          },
          {
            "min": "357718",
            "max": "366773",
            "value": "5120"
          },
          {
            "min": "366774",
            "max": "376058",
            "value": "5130"
          },
          {
            "min": "376059",
            "max": "385578",
            "value": "5140"
          },
          {
            "min": "385579",
            "max": "395339",
            "value": "5150"
          },
          {
            "min": "395340",
            "max": "405347",
            "value": "5160"
          },
          {
            "min": "405348",
            "max": "415608",
            "value": "5170"
          },
          {
            "min": "415609",
            "max": "426130",
            "value": "5180"
          },
          {
            "min": "426131",
            "max": "436917",
            "value": "5190"
          },
          {
            "min": "436918",
            "max": "447978",
            "value": "5200"
          },
          {
            "min": "447979",
            "max": "459318",
            "value": "5210"
          },
          {
            "min": "459319",
            "max": "470946",
            "value": "5220"
          },
          {
            "min": "470947",
            "max": "482868",
            "value": "5230"
          },
          {
            "min": "482869",
            "max": "495092",
            "value": "5240"
          },
          {
            "min": "495093",
            "max": "507625",
            "value": "5250"
          },
          {
            "min": "507626",
            "max": "520476",
            "value": "5260"
          },
          {
            "min": "520477",
            "max": "533652",
            "value": "5270"
          },
          {
            "min": "533653",
            "max": "547161",
            "value": "5280"
          },
          {
            "min": "547162",
            "max": "561013",
            "value": "5290"
          },
          {
            "min": "561014",
            "max": "575215",
            "value": "5300"
          },
          {
            "min": "575216",
            "max": "589777",
            "value": "5310"
          },
          {
            "min": "589778",
            "max": "604707",
            "value": "5320"
          },
          {
            "min": "604708",
            "max": "620015",
            "value": "5330"
          },
          {
            "min": "620016",
            "max": "635711",
            "value": "5340"
          },
          {
            "min": "635712",
            "max": "651804",
            "value": "5350"
          },
          {
            "min": "651805",
            "max": "668305",
            "value": "5360"
          },
          {
            "min": "668306",
            "max": "685223",
            "value": "5370"
          },
          {
            "min": "685224",
            "max": "702569",
            "value": "5380"
          },
          {
            "min": "702570",
            "max": "720355",
            "value": "5390"
          },
          {
            "min": "720356",
            "max": "738591",
            "value": "5400"
          },
          {
            "min": "738592",
            "max": "757288",
            "value": "5410"
          },
          {
            "min": "757289",
            "max": "776459",
            "value": "5420"
          },
          {
            "min": "776460",
            "max": "796115",
            "value": "5430"
          },
          {
            "min": "796116",
            "max": "816269",
            "value": "5440"
          },
          {
            "min": "816270",
            "max": "836933",
            "value": "5450"
          },
          {
            "min": "836934",
            "max": "858120",
            "value": "5460"
          },
          {
            "min": "858121",
            "max": "879844",
            "value": "5470"
          },
          {
            "min": "879845",
            "max": "902117",
            "value": "5480"
          },
          {
            "min": "902118",
            "max": "924954",
            "value": "5490"
          },
          {
            "min": "924955",
            "max": "948369",
            "value": "5500"
          },
          {
            "min": "948370",
            "max": "972378",
            "value": "5510"
          },
          {
            "min": "972379",
            "max": "996993",
            "value": "5520"
          },
          {
            "min": "996994",
            "max": "1022232",
            "value": "5530"
          },
          {
            "min": "1022233",
            "max": "1048110",
            "value": "5540"
          },
          {
            "min": "1048111",
            "max": "1074643",
            "value": "5550"
          },
          {
            "min": "1074644",
            "max": "1101848",
            "value": "5560"
          },
          {
            "min": "1101849",
            "max": "1129742",
            "value": "5570"
          },
          {
            "min": "1129743",
            "max": "1158341",
            "value": "5580"
          },
          {
            "min": "1158342",
            "max": "1187665",
            "value": "5590"
          },
          {
            "min": "1187666",
            "max": "1217731",
            "value": "5600"
          },
          {
            "min": "1217732",
            "max": "1248558",
            "value": "5610"
          },
          {
            "min": "1248559",
            "max": "1280165",
            "value": "5620"
          },
          {
            "min": "1280166",
            "max": "1312573",
            "value": "5630"
          },
          {
            "min": "1312574",
            "max": "1345801",
            "value": "5640"
          },
          {
            "min": "1345802",
            "max": "1379870",
            "value": "5650"
          },
          {
            "min": "1379871",
            "max": "1414801",
            "value": "5660"
          },
          {
            "min": "1414802",
            "max": "1450617",
            "value": "5670"
          },
          {
            "min": "1450618",
            "max": "1487340",
            "value": "5680"
          },
          {
            "min": "1487341",
            "max": "1524992",
            "value": "5690"
          },
          {
            "min": "1524993",
            "max": "1563597",
            "value": "5700"
          },
          {
            "min": "1563598",
            "max": "1603180",
            "value": "5710"
          },
          {
            "min": "1603181",
            "max": "1643765",
            "value": "5720"
          },
          {
            "min": "1643766",
            "max": "1685377",
            "value": "5730"
          },
          {
            "min": "1685378",
            "max": "1728042",
            "value": "5740"
          },
          {
            "min": "1728043",
            "max": "1771788",
            "value": "5750"
          },
          {
            "min": "1771789",
            "max": "1816641",
            "value": "5760"
          },
          {
            "min": "1816642",
            "max": "1862629",
            "value": "5770"
          },
          {
            "min": "1862630",
            "max": "1909782",
            "value": "5780"
          },
          {
            "min": "1909783",
            "max": "1958129",
            "value": "5790"
          },
          {
            "min": "1958130",
            "max": "2007699",
            "value": "5800"
          },
          {
            "min": "2007700",
            "max": "2058524",
            "value": "5810"
          },
          {
            "min": "2058525",
            "max": "2110636",
            "value": "5820"
          },
          {
            "min": "2110637",
            "max": "2164067",
            "value": "5830"
          },
          {
            "min": "2164068",
            "max": "2218850",
            "value": "5840"
          },
          {
            "min": "2218851",
            "max": "2275021",
            "value": "5850"
          },
          {
            "min": "2275022",
            "max": "2332613",
            "value": "5860"
          },
          {
            "min": "2332614",
            "max": "2391664",
            "value": "5870"
          },
          {
            "min": "2391665",
            "max": "2452209",
            "value": "5880"
          },
          {
            "min": "2452210",
            "max": "2514287",
            "value": "5890"
          },
          {
            "min": "2514288",
            "max": "2577936",
            "value": "5900"
          },
          {
            "min": "2577937",
            "max": "2643197",
            "value": "5910"
          },
          {
            "min": "2643198",
            "max": "2710110",
            "value": "5920"
          },
          {
            "min": "2710111",
            "max": "2778717",
            "value": "5930"
          },
          {
            "min": "2778718",
            "max": "2849060",
            "value": "5940"
          },
          {
            "min": "2849061",
            "max": "2921185",
            "value": "5950"
          },
          {
            "min": "2921186",
            "max": "2995135",
            "value": "5960"
          },
          {
            "min": "2995136",
            "max": "3070957",
            "value": "5970"
          },
          {
            "min": "3070958",
            "max": "3148699",
            "value": "5980"
          },
          {
            "min": "3148700",
            "max": "3228408",
            "value": "5990"
          },
          {
            "min": "3228409",
            "max": "3310136",
            "value": "6000"
          },
          {
            "min": "3310137",
            "max": "3393933",
            "value": "6010"
          },
          {
            "min": "3393934",
            "max": "3479850",
            "value": "6020"
          },
          {
            "min": "3479851",
            "max": "3567943",
            "value": "6030"
          },
          {
            "min": "3567944",
            "max": "3658266",
            "value": "6040"
          },
          {
            "min": "3658267",
            "max": "3750876",
            "value": "6050"
          },
          {
            "min": "3750877",
            "max": "3845829",
            "value": "6060"
          },
          {
            "min": "3845830",
            "max": "3943187",
            "value": "6070"
          },
          {
            "min": "3943188",
            "max": "4043009",
            "value": "6080"
          },
          {
            "min": "4043010",
            "max": "4145359",
            "value": "6090"
          },
          {
            "min": "4145360",
            "max": "4250299",
            "value": "6100"
          },
          {
            "min": "4250300",
            "max": "4357896",
            "value": "6110"
          },
          {
            "min": "4357897",
            "max": "4468216",
            "value": "6120"
          },
          {
            "min": "4468217",
            "max": "4581330",
            "value": "6130"
          },
          {
            "min": "4581331",
            "max": "4697307",
            "value": "6140"
          },
          {
            "min": "4697308",
            "max": "4816220",
            "value": "6150"
          },
          {
            "min": "4816221",
            "max": "4938143",
            "value": "6160"
          },
          {
            "min": "4938144",
            "max": "5063153",
            "value": "6170"
          },
          {
            "min": "5063154",
            "max": "5191327",
            "value": "6180"
          },
          {
            "min": "5191328",
            "max": "5322746",
            "value": "6190"
          },
          {
            "min": "5322747",
            "max": "5457492",
            "value": "6200"
          },
          {
            "min": "5457493",
            "max": "5595649",
            "value": "6210"
          },
          {
            "min": "5595650",
            "max": "5737304",
            "value": "6220"
          },
          {
            "min": "5737305",
            "max": "5882544",
            "value": "6230"
          },
          {
            "min": "5882545",
            "max": "5999994",
            "value": "6240"
          }
        ]
      }
    }
  },
  "nodes": [
    {
      "id": "sumFH",
      "op": "math.add",
      "args": [
        "$in.saudiFull",
        "$in.saudiHalf"
      ]
    },
    {
      "id": "sumZE",
      "op": "math.add",
      "args": [
        "$in.saudiZero",
        "$in.expats"
      ]
    },
    {
      "id": "sumDP",
      "op": "math.add",
      "args": [
        "$in.saudiDisabled",
        "$in.saudiPartTime"
      ]
    },
    {
      "id": "sumFHD",
      "op": "math.add",
      "args": [
        "$n.sumFH",
        "$n.sumDP"
      ]
    },
    {
      "id": "totalSaudis",
      "op": "math.add",
      "args": [
        "$n.sumFHD",
        "$in.saudiZero"
      ]
    },
    {
      "id": "sumFHZE",
      "op": "math.add",
      "args": [
        "$n.sumFH",
        "$n.sumZE"
      ]
    },
    {
      "id": "totalWorkforce",
      "op": "math.add",
      "args": [
        "$n.sumFHZE",
        "$n.sumDP"
      ]
    },
    {
      "id": "hasWorkforce",
      "op": "logic.gt",
      "args": [
        "$n.totalWorkforce",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "workforceGe10",
      "op": "logic.gte",
      "args": [
        "$n.totalWorkforce",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "disabledCapLarge",
      "op": "math.divRound",
      "args": [
        "$n.totalWorkforce",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "disabledCapSmall",
      "op": "logic.if",
      "args": [
        "$n.hasWorkforce",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "disabledCap",
      "op": "logic.if",
      "args": [
        "$n.workforceGe10",
        "$n.disabledCapLarge",
        "$n.disabledCapSmall"
      ]
    },
    {
      "id": "disabledAt4x",
      "op": "math.min",
      "args": [
        "$in.saudiDisabled",
        "$n.disabledCap"
      ]
    },
    {
      "id": "disabledAt1x",
      "op": "math.sub",
      "args": [
        "$in.saudiDisabled",
        "$n.disabledAt4x"
      ]
    },
    {
      "id": "fullPtsTenths",
      "op": "math.mul",
      "args": [
        "$in.saudiFull",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "halfPtsTenths",
      "op": "math.mul",
      "args": [
        "$in.saudiHalf",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "disabled4xPts",
      "op": "math.mul",
      "args": [
        "$n.disabledAt4x",
        {
          "int": "40"
        }
      ]
    },
    {
      "id": "disabled1xPts",
      "op": "math.mul",
      "args": [
        "$n.disabledAt1x",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "disabledPtsTenths",
      "op": "math.add",
      "args": [
        "$n.disabled4xPts",
        "$n.disabled1xPts"
      ]
    },
    {
      "id": "partTimePtsTenths",
      "op": "math.mul",
      "args": [
        "$in.saudiPartTime",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "wSum1",
      "op": "math.add",
      "args": [
        "$n.fullPtsTenths",
        "$n.halfPtsTenths"
      ]
    },
    {
      "id": "wSum2",
      "op": "math.add",
      "args": [
        "$n.disabledPtsTenths",
        "$n.partTimePtsTenths"
      ]
    },
    {
      "id": "weightedTenths",
      "op": "math.add",
      "args": [
        "$n.wSum1",
        "$n.wSum2"
      ]
    },
    {
      "id": "hasHalfAvail",
      "op": "logic.gt",
      "args": [
        "$in.saudiHalf",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "zCapTenths",
      "op": "math.mul",
      "args": [
        "$in.saudiZero",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "hCapTenths",
      "op": "math.mul",
      "args": [
        "$in.saudiHalf",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "totalUpgradeCapTenths",
      "op": "math.add",
      "args": [
        "$n.zCapTenths",
        "$n.hCapTenths"
      ]
    },
    {
      "id": "clampedWorkforce",
      "op": "math.max",
      "args": [
        {
          "int": "1"
        },
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "curve_retail",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.retail",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_construction",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.construction",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_it",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.it",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_hospitality",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.hospitality",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_manufacturing",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.manufacturing",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_healthcare",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.healthcare",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "curve_professional",
      "op": "lookup.range",
      "args": [
        "$p.baseCurves.professional",
        "$n.clampedWorkforce"
      ],
      "field": "value"
    },
    {
      "id": "isSecConst",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "construction"
        }
      ]
    },
    {
      "id": "isSecIt",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "it"
        }
      ]
    },
    {
      "id": "isSecHosp",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "hospitality"
        }
      ]
    },
    {
      "id": "isSecMfg",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "manufacturing"
        }
      ]
    },
    {
      "id": "isSecHealth",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "healthcare"
        }
      ]
    },
    {
      "id": "isSecProf",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "professional"
        }
      ]
    },
    {
      "id": "isSecCustom",
      "op": "logic.eq",
      "args": [
        "$in.sectorId",
        {
          "literal": "custom"
        }
      ]
    },
    {
      "id": "pickCurveRC",
      "op": "logic.if",
      "args": [
        "$n.isSecConst",
        "$n.curve_construction",
        "$n.curve_retail"
      ]
    },
    {
      "id": "pickCurveIH",
      "op": "logic.if",
      "args": [
        "$n.isSecHosp",
        "$n.curve_hospitality",
        "$n.curve_it"
      ]
    },
    {
      "id": "pickCurveMH",
      "op": "logic.if",
      "args": [
        "$n.isSecHealth",
        "$n.curve_healthcare",
        "$n.curve_manufacturing"
      ]
    },
    {
      "id": "isGroupIH",
      "op": "logic.or",
      "args": [
        "$n.isSecIt",
        "$n.isSecHosp"
      ]
    },
    {
      "id": "isGroupMH",
      "op": "logic.or",
      "args": [
        "$n.isSecMfg",
        "$n.isSecHealth"
      ]
    },
    {
      "id": "pickCurveLeft",
      "op": "logic.if",
      "args": [
        "$n.isGroupIH",
        "$n.pickCurveIH",
        "$n.pickCurveRC"
      ]
    },
    {
      "id": "pickCurveRight",
      "op": "logic.if",
      "args": [
        "$n.isGroupMH",
        "$n.pickCurveMH",
        "$n.curve_professional"
      ]
    },
    {
      "id": "isGroupRight",
      "op": "logic.or",
      "args": [
        "$n.isSecMfg",
        "$n.isSecHealth",
        "$n.isSecProf"
      ]
    },
    {
      "id": "activeBaseBps",
      "op": "logic.if",
      "args": [
        "$n.isGroupRight",
        "$n.pickCurveRight",
        "$n.pickCurveLeft"
      ]
    },
    {
      "id": "cLowBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "cLowBps"
    },
    {
      "id": "cMidBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "cMidBps"
    },
    {
      "id": "cHighBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "cHighBps"
    },
    {
      "id": "cPlatBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "cPlatBps"
    },
    {
      "id": "fLowBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "floorLowBps"
    },
    {
      "id": "fMidBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "floorMidBps"
    },
    {
      "id": "fHighBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "floorHighBps"
    },
    {
      "id": "fPlatBps",
      "op": "lookup.exact",
      "args": [
        "$p.sectorOffsets",
        "$in.sectorId"
      ],
      "field": "floorPlatBps"
    },
    {
      "id": "secLowSum",
      "op": "math.add",
      "args": [
        "$n.activeBaseBps",
        "$n.cLowBps"
      ]
    },
    {
      "id": "secLowBps",
      "op": "math.max",
      "args": [
        "$n.fLowBps",
        "$n.secLowSum"
      ]
    },
    {
      "id": "secMidSum",
      "op": "math.add",
      "args": [
        "$n.activeBaseBps",
        "$n.cMidBps"
      ]
    },
    {
      "id": "secMidBps",
      "op": "math.max",
      "args": [
        "$n.fMidBps",
        "$n.secMidSum"
      ]
    },
    {
      "id": "secHighSum",
      "op": "math.add",
      "args": [
        "$n.activeBaseBps",
        "$n.cHighBps"
      ]
    },
    {
      "id": "secHighBps",
      "op": "math.max",
      "args": [
        "$n.fHighBps",
        "$n.secHighSum"
      ]
    },
    {
      "id": "secPlatSum",
      "op": "math.add",
      "args": [
        "$n.activeBaseBps",
        "$n.cPlatBps"
      ]
    },
    {
      "id": "secPlatBps",
      "op": "math.max",
      "args": [
        "$n.fPlatBps",
        "$n.secPlatSum"
      ]
    },
    {
      "id": "rawLowBps",
      "op": "logic.if",
      "args": [
        "$n.isSecCustom",
        "$in.customLowGreenBps",
        "$n.secLowBps"
      ]
    },
    {
      "id": "rawMidBps",
      "op": "logic.if",
      "args": [
        "$n.isSecCustom",
        "$in.customMidGreenBps",
        "$n.secMidBps"
      ]
    },
    {
      "id": "rawHighBps",
      "op": "logic.if",
      "args": [
        "$n.isSecCustom",
        "$in.customHighGreenBps",
        "$n.secHighBps"
      ]
    },
    {
      "id": "rawPlatBps",
      "op": "logic.if",
      "args": [
        "$n.isSecCustom",
        "$in.customPlatinumBps",
        "$n.secPlatBps"
      ]
    },
    {
      "id": "lowFloor100",
      "op": "math.max",
      "args": [
        {
          "int": "100"
        },
        "$n.rawLowBps"
      ]
    },
    {
      "id": "lowGreenBps",
      "op": "math.min",
      "args": [
        {
          "int": "9700"
        },
        "$n.lowFloor100"
      ]
    },
    {
      "id": "rawLowP100",
      "op": "math.add",
      "args": [
        "$n.rawLowBps",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "midFloor200",
      "op": "math.max",
      "args": [
        {
          "int": "200"
        },
        "$n.rawMidBps"
      ]
    },
    {
      "id": "midFloorAll",
      "op": "math.max",
      "args": [
        "$n.rawLowP100",
        "$n.midFloor200"
      ]
    },
    {
      "id": "midGreenBps",
      "op": "math.min",
      "args": [
        {
          "int": "9800"
        },
        "$n.midFloorAll"
      ]
    },
    {
      "id": "rawLowP200",
      "op": "math.add",
      "args": [
        "$n.rawLowBps",
        {
          "int": "200"
        }
      ]
    },
    {
      "id": "rawMidP100",
      "op": "math.add",
      "args": [
        "$n.rawMidBps",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "highPair1",
      "op": "math.max",
      "args": [
        "$n.rawLowP200",
        "$n.rawMidP100"
      ]
    },
    {
      "id": "highFloor300",
      "op": "math.max",
      "args": [
        {
          "int": "300"
        },
        "$n.rawHighBps"
      ]
    },
    {
      "id": "highFloorAll",
      "op": "math.max",
      "args": [
        "$n.highPair1",
        "$n.highFloor300"
      ]
    },
    {
      "id": "highGreenBps",
      "op": "math.min",
      "args": [
        {
          "int": "9900"
        },
        "$n.highFloorAll"
      ]
    },
    {
      "id": "rawLowP300",
      "op": "math.add",
      "args": [
        "$n.rawLowBps",
        {
          "int": "300"
        }
      ]
    },
    {
      "id": "rawMidP200",
      "op": "math.add",
      "args": [
        "$n.rawMidBps",
        {
          "int": "200"
        }
      ]
    },
    {
      "id": "rawHighP100",
      "op": "math.add",
      "args": [
        "$n.rawHighBps",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "platPair1",
      "op": "math.max",
      "args": [
        "$n.rawLowP300",
        "$n.rawMidP200"
      ]
    },
    {
      "id": "platFloor400",
      "op": "math.max",
      "args": [
        {
          "int": "400"
        },
        "$n.rawPlatBps"
      ]
    },
    {
      "id": "platPair2",
      "op": "math.max",
      "args": [
        "$n.rawHighP100",
        "$n.platFloor400"
      ]
    },
    {
      "id": "platFloorAll",
      "op": "math.max",
      "args": [
        "$n.platPair1",
        "$n.platPair2"
      ]
    },
    {
      "id": "platinumBps",
      "op": "math.min",
      "args": [
        {
          "int": "10000"
        },
        "$n.platFloorAll"
      ]
    },
    {
      "id": "lhsScaled",
      "op": "math.mul",
      "args": [
        "$n.weightedTenths",
        {
          "int": "1000"
        }
      ]
    },
    {
      "id": "safeWorkforce",
      "op": "logic.if",
      "args": [
        "$n.hasWorkforce",
        "$n.totalWorkforce",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawRateBps",
      "op": "math.divRound",
      "args": [
        "$n.lhsScaled",
        "$n.safeWorkforce"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rateBps",
      "op": "logic.if",
      "args": [
        "$n.hasWorkforce",
        "$n.rawRateBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rhsLow",
      "op": "math.mul",
      "args": [
        "$n.lowGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "rhsMid",
      "op": "math.mul",
      "args": [
        "$n.midGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "rhsHigh",
      "op": "math.mul",
      "args": [
        "$n.highGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "rhsPlat",
      "op": "math.mul",
      "args": [
        "$n.platinumBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "geLow",
      "op": "logic.gte",
      "args": [
        "$n.lhsScaled",
        "$n.rhsLow"
      ]
    },
    {
      "id": "geMid",
      "op": "logic.gte",
      "args": [
        "$n.lhsScaled",
        "$n.rhsMid"
      ]
    },
    {
      "id": "geHigh",
      "op": "logic.gte",
      "args": [
        "$n.lhsScaled",
        "$n.rhsHigh"
      ]
    },
    {
      "id": "gePlat",
      "op": "logic.gte",
      "args": [
        "$n.lhsScaled",
        "$n.rhsPlat"
      ]
    },
    {
      "id": "isPlat",
      "op": "logic.and",
      "args": [
        "$n.hasWorkforce",
        "$n.gePlat"
      ]
    },
    {
      "id": "isHighRaw",
      "op": "logic.and",
      "args": [
        "$n.hasWorkforce",
        "$n.geHigh"
      ]
    },
    {
      "id": "isMidRaw",
      "op": "logic.and",
      "args": [
        "$n.hasWorkforce",
        "$n.geMid"
      ]
    },
    {
      "id": "isLowRaw",
      "op": "logic.and",
      "args": [
        "$n.hasWorkforce",
        "$n.geLow"
      ]
    },
    {
      "id": "bandLowPart",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bandMidPart",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bandHighPart",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bandPlatPart",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bc1",
      "op": "math.add",
      "args": [
        "$n.bandLowPart",
        "$n.bandMidPart"
      ]
    },
    {
      "id": "bc2",
      "op": "math.add",
      "args": [
        "$n.bandHighPart",
        "$n.bandPlatPart"
      ]
    },
    {
      "id": "bandCode",
      "op": "math.add",
      "args": [
        "$n.bc1",
        "$n.bc2"
      ]
    },
    {
      "id": "bStr01",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        {
          "literal": "low-green"
        },
        {
          "literal": "red"
        }
      ]
    },
    {
      "id": "bStr23",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        {
          "literal": "high-green"
        },
        {
          "literal": "mid-green"
        }
      ]
    },
    {
      "id": "bStr03",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.bStr23",
        "$n.bStr01"
      ]
    },
    {
      "id": "band",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "literal": "platinum"
        },
        "$n.bStr03"
      ]
    },
    {
      "id": "nt01",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        {
          "literal": "mid-green"
        },
        {
          "literal": "low-green"
        }
      ]
    },
    {
      "id": "nt23",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        {
          "literal": "platinum"
        },
        {
          "literal": "high-green"
        }
      ]
    },
    {
      "id": "nt03",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.nt23",
        "$n.nt01"
      ]
    },
    {
      "id": "nextBand",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "literal": "none"
        },
        "$n.nt03"
      ]
    },
    {
      "id": "ntBps01",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.midGreenBps",
        "$n.lowGreenBps"
      ]
    },
    {
      "id": "ntBps23",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.platinumBps",
        "$n.highGreenBps"
      ]
    },
    {
      "id": "ntBps03",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.ntBps23",
        "$n.ntBps01"
      ]
    },
    {
      "id": "nextTargetBps",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.ntBps03"
      ]
    },
    {
      "id": "nextRhs",
      "op": "math.mul",
      "args": [
        "$n.nextTargetBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "nextDeficitScaled",
      "op": "math.sub",
      "args": [
        "$n.nextRhs",
        "$n.lhsScaled"
      ]
    },
    {
      "id": "nextNeedPos",
      "op": "logic.gt",
      "args": [
        "$n.nextDeficitScaled",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "nextTargetPos",
      "op": "logic.gt",
      "args": [
        "$n.nextTargetBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "nextNeedsHires",
      "op": "logic.and",
      "args": [
        "$n.nextTargetPos",
        "$n.nextNeedPos"
      ]
    },
    {
      "id": "nextTargetLt100",
      "op": "logic.lt",
      "args": [
        "$n.nextTargetBps",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "nextTargetEq100",
      "op": "logic.eq",
      "args": [
        "$n.nextTargetBps",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "nextImpossible",
      "op": "logic.and",
      "args": [
        "$n.nextNeedsHires",
        "$n.nextTargetEq100"
      ]
    },
    {
      "id": "hiresForNextPossible",
      "op": "logic.not",
      "args": [
        "$n.nextImpossible"
      ]
    },
    {
      "id": "nextDenomRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "10000"
        },
        "$n.nextTargetBps"
      ]
    },
    {
      "id": "nextDenomSafe",
      "op": "logic.if",
      "args": [
        "$n.nextTargetLt100",
        "$n.nextDenomRaw",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "nextHiresCeil",
      "op": "math.divRound",
      "args": [
        "$n.nextDeficitScaled",
        "$n.nextDenomSafe"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "nextHiresValid",
      "op": "logic.if",
      "args": [
        "$n.nextNeedsHires",
        "$n.nextHiresCeil",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hiresForNext",
      "op": "logic.if",
      "args": [
        "$n.hiresForNextPossible",
        "$n.nextHiresValid",
        {
          "int": "-1"
        }
      ]
    },
    {
      "id": "midDeficitScaled",
      "op": "math.sub",
      "args": [
        "$n.rhsMid",
        "$n.lhsScaled"
      ]
    },
    {
      "id": "midNeedPos",
      "op": "logic.gt",
      "args": [
        "$n.midDeficitScaled",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "midDenom",
      "op": "math.sub",
      "args": [
        {
          "int": "10000"
        },
        "$n.midGreenBps"
      ]
    },
    {
      "id": "midHiresCeil",
      "op": "math.divRound",
      "args": [
        "$n.midDeficitScaled",
        "$n.midDenom"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "hiresForMidGreen",
      "op": "logic.if",
      "args": [
        "$n.midNeedPos",
        "$n.midHiresCeil",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tgtRhs",
      "op": "math.mul",
      "args": [
        "$in.targetRatioBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "tgtDeficitScaled",
      "op": "math.sub",
      "args": [
        "$n.tgtRhs",
        "$n.lhsScaled"
      ]
    },
    {
      "id": "tgtNeedPos",
      "op": "logic.gt",
      "args": [
        "$n.tgtDeficitScaled",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tgtPos",
      "op": "logic.gt",
      "args": [
        "$in.targetRatioBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "tgtNeedsHires",
      "op": "logic.and",
      "args": [
        "$n.tgtPos",
        "$n.tgtNeedPos"
      ]
    },
    {
      "id": "tgtLt100",
      "op": "logic.lt",
      "args": [
        "$in.targetRatioBps",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "tgtEq100",
      "op": "logic.eq",
      "args": [
        "$in.targetRatioBps",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "tgtImpossible",
      "op": "logic.and",
      "args": [
        "$n.tgtNeedsHires",
        "$n.tgtEq100"
      ]
    },
    {
      "id": "hiresForTargetPossible",
      "op": "logic.not",
      "args": [
        "$n.tgtImpossible"
      ]
    },
    {
      "id": "tgtDenomRaw",
      "op": "math.sub",
      "args": [
        {
          "int": "10000"
        },
        "$in.targetRatioBps"
      ]
    },
    {
      "id": "tgtDenomSafe",
      "op": "logic.if",
      "args": [
        "$n.tgtLt100",
        "$n.tgtDenomRaw",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "tgtHiresCeil",
      "op": "math.divRound",
      "args": [
        "$n.tgtDeficitScaled",
        "$n.tgtDenomSafe"
      ],
      "rounding": "CEIL"
    },
    {
      "id": "tgtHiresValid",
      "op": "logic.if",
      "args": [
        "$n.tgtNeedsHires",
        "$n.tgtHiresCeil",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hiresForTarget",
      "op": "logic.if",
      "args": [
        "$n.hiresForTargetPossible",
        "$n.tgtHiresValid",
        {
          "int": "-1"
        }
      ]
    },
    {
      "id": "lowFloorPos",
      "op": "logic.gt",
      "args": [
        "$n.lowGreenBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "canExpLow",
      "op": "logic.and",
      "args": [
        "$n.isLowRaw",
        "$n.lowFloorPos"
      ]
    },
    {
      "id": "expLowRawMaxN",
      "op": "math.divRound",
      "args": [
        "$n.lhsScaled",
        "$n.lowGreenBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "expLowDiff",
      "op": "math.sub",
      "args": [
        "$n.expLowRawMaxN",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "expLowPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.expLowDiff"
      ]
    },
    {
      "id": "expatHeadroomLow",
      "op": "logic.if",
      "args": [
        "$n.canExpLow",
        "$n.expLowPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "midFloorPos",
      "op": "logic.gt",
      "args": [
        "$n.midGreenBps",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "canExpMid",
      "op": "logic.and",
      "args": [
        "$n.isMidRaw",
        "$n.midFloorPos"
      ]
    },
    {
      "id": "expMidRawMaxN",
      "op": "math.divRound",
      "args": [
        "$n.lhsScaled",
        "$n.midGreenBps"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "expMidDiff",
      "op": "math.sub",
      "args": [
        "$n.expMidRawMaxN",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "expMidPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.expMidDiff"
      ]
    },
    {
      "id": "expatHeadroomMid",
      "op": "logic.if",
      "args": [
        "$n.canExpMid",
        "$n.expMidPos",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isPhase2027",
      "op": "logic.eq",
      "args": [
        "$in.regimeId",
        {
          "literal": "phase2027"
        }
      ]
    },
    {
      "id": "fullMinHalalas",
      "op": "logic.if",
      "args": [
        "$n.isPhase2027",
        "$p.phase2027FullMinHalalas",
        "$p.currentFullMinHalalas"
      ]
    },
    {
      "id": "halfMinHalalas",
      "op": "logic.if",
      "args": [
        "$n.isPhase2027",
        "$p.phase2027HalfMinHalalas",
        "$p.currentHalfMinHalalas"
      ]
    },
    {
      "id": "stepPerHalfHalalas",
      "op": "math.sub",
      "args": [
        "$n.fullMinHalalas",
        "$n.halfMinHalalas"
      ]
    },
    {
      "id": "stepPerZeroMinHalalas",
      "op": "math.add",
      "args": [
        "$n.stepPerHalfHalalas",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "wageGeFull",
      "op": "logic.gte",
      "args": [
        "$in.wageCheckHalalas",
        "$n.fullMinHalalas"
      ]
    },
    {
      "id": "wageGeHalf",
      "op": "logic.gte",
      "args": [
        "$in.wageCheckHalalas",
        "$n.halfMinHalalas"
      ]
    },
    {
      "id": "wageTierNotFull",
      "op": "logic.if",
      "args": [
        "$n.wageGeHalf",
        {
          "literal": "half"
        },
        {
          "literal": "zero"
        }
      ]
    },
    {
      "id": "wageTier",
      "op": "logic.if",
      "args": [
        "$n.wageGeFull",
        {
          "literal": "full"
        },
        "$n.wageTierNotFull"
      ]
    },
    {
      "id": "wageWtNotFull",
      "op": "logic.if",
      "args": [
        "$n.wageGeHalf",
        {
          "int": "5"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "wageWeightTenths",
      "op": "logic.if",
      "args": [
        "$n.wageGeFull",
        {
          "int": "10"
        },
        "$n.wageWtNotFull"
      ]
    },
    {
      "id": "wageDiffHalf",
      "op": "math.sub",
      "args": [
        "$n.halfMinHalalas",
        "$in.wageCheckHalalas"
      ]
    },
    {
      "id": "wageDiffFull",
      "op": "math.sub",
      "args": [
        "$n.fullMinHalalas",
        "$in.wageCheckHalalas"
      ]
    },
    {
      "id": "wageGapToHalfHalalas",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.wageDiffHalf"
      ]
    },
    {
      "id": "wageGapToFullHalalas",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.wageDiffFull"
      ]
    },
    {
      "id": "up_low_rhs",
      "op": "math.mul",
      "args": [
        "$n.lowGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "up_low_minW",
      "op": "math.divRound",
      "args": [
        "$n.up_low_rhs",
        {
          "int": "1000"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_low_rawDef",
      "op": "math.sub",
      "args": [
        "$n.up_low_minW",
        "$n.weightedTenths"
      ]
    },
    {
      "id": "up_low_def",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.up_low_rawDef"
      ]
    },
    {
      "id": "up_low_div10",
      "op": "math.divRound",
      "args": [
        "$n.up_low_def",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "up_low_upZ1",
      "op": "math.min",
      "args": [
        "$n.up_low_div10",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_low_upZ1Pts",
      "op": "math.mul",
      "args": [
        "$n.up_low_upZ1",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "up_low_rem",
      "op": "math.sub",
      "args": [
        "$n.up_low_def",
        "$n.up_low_upZ1Pts"
      ]
    },
    {
      "id": "up_low_remNeedH",
      "op": "math.divRound",
      "args": [
        "$n.up_low_rem",
        {
          "int": "5"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_low_half",
      "op": "math.min",
      "args": [
        "$n.up_low_remNeedH",
        "$in.saudiHalf"
      ]
    },
    {
      "id": "up_low_zLeft",
      "op": "logic.lt",
      "args": [
        "$n.up_low_upZ1",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_low_hShort",
      "op": "logic.gt",
      "args": [
        "$n.up_low_rem",
        "$n.hCapTenths"
      ]
    },
    {
      "id": "up_low_takeZ2",
      "op": "logic.and",
      "args": [
        "$n.up_low_zLeft",
        "$n.up_low_hShort"
      ]
    },
    {
      "id": "up_low_upZ2",
      "op": "logic.if",
      "args": [
        "$n.up_low_takeZ2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "up_low_zero",
      "op": "math.add",
      "args": [
        "$n.up_low_upZ1",
        "$n.up_low_upZ2"
      ]
    },
    {
      "id": "up_low_possible",
      "op": "logic.gte",
      "args": [
        "$n.totalUpgradeCapTenths",
        "$n.up_low_def"
      ]
    },
    {
      "id": "up_low_hMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_low_half",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "up_low_zMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_low_zero",
        "$n.stepPerZeroMinHalalas"
      ]
    },
    {
      "id": "up_low_minCost",
      "op": "math.add",
      "args": [
        "$n.up_low_hMinCost",
        "$n.up_low_zMinCost"
      ]
    },
    {
      "id": "up_low_maxHalf",
      "op": "math.mul",
      "args": [
        "$n.up_low_half",
        "$n.stepPerHalfHalalas"
      ]
    },
    {
      "id": "up_mid_rhs",
      "op": "math.mul",
      "args": [
        "$n.midGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "up_mid_minW",
      "op": "math.divRound",
      "args": [
        "$n.up_mid_rhs",
        {
          "int": "1000"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_mid_rawDef",
      "op": "math.sub",
      "args": [
        "$n.up_mid_minW",
        "$n.weightedTenths"
      ]
    },
    {
      "id": "up_mid_def",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.up_mid_rawDef"
      ]
    },
    {
      "id": "up_mid_div10",
      "op": "math.divRound",
      "args": [
        "$n.up_mid_def",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "up_mid_upZ1",
      "op": "math.min",
      "args": [
        "$n.up_mid_div10",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_mid_upZ1Pts",
      "op": "math.mul",
      "args": [
        "$n.up_mid_upZ1",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "up_mid_rem",
      "op": "math.sub",
      "args": [
        "$n.up_mid_def",
        "$n.up_mid_upZ1Pts"
      ]
    },
    {
      "id": "up_mid_remNeedH",
      "op": "math.divRound",
      "args": [
        "$n.up_mid_rem",
        {
          "int": "5"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_mid_half",
      "op": "math.min",
      "args": [
        "$n.up_mid_remNeedH",
        "$in.saudiHalf"
      ]
    },
    {
      "id": "up_mid_zLeft",
      "op": "logic.lt",
      "args": [
        "$n.up_mid_upZ1",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_mid_hShort",
      "op": "logic.gt",
      "args": [
        "$n.up_mid_rem",
        "$n.hCapTenths"
      ]
    },
    {
      "id": "up_mid_takeZ2",
      "op": "logic.and",
      "args": [
        "$n.up_mid_zLeft",
        "$n.up_mid_hShort"
      ]
    },
    {
      "id": "up_mid_upZ2",
      "op": "logic.if",
      "args": [
        "$n.up_mid_takeZ2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "up_mid_zero",
      "op": "math.add",
      "args": [
        "$n.up_mid_upZ1",
        "$n.up_mid_upZ2"
      ]
    },
    {
      "id": "up_mid_possible",
      "op": "logic.gte",
      "args": [
        "$n.totalUpgradeCapTenths",
        "$n.up_mid_def"
      ]
    },
    {
      "id": "up_mid_hMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_mid_half",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "up_mid_zMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_mid_zero",
        "$n.stepPerZeroMinHalalas"
      ]
    },
    {
      "id": "up_mid_minCost",
      "op": "math.add",
      "args": [
        "$n.up_mid_hMinCost",
        "$n.up_mid_zMinCost"
      ]
    },
    {
      "id": "up_mid_maxHalf",
      "op": "math.mul",
      "args": [
        "$n.up_mid_half",
        "$n.stepPerHalfHalalas"
      ]
    },
    {
      "id": "up_high_rhs",
      "op": "math.mul",
      "args": [
        "$n.highGreenBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "up_high_minW",
      "op": "math.divRound",
      "args": [
        "$n.up_high_rhs",
        {
          "int": "1000"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_high_rawDef",
      "op": "math.sub",
      "args": [
        "$n.up_high_minW",
        "$n.weightedTenths"
      ]
    },
    {
      "id": "up_high_def",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.up_high_rawDef"
      ]
    },
    {
      "id": "up_high_div10",
      "op": "math.divRound",
      "args": [
        "$n.up_high_def",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "up_high_upZ1",
      "op": "math.min",
      "args": [
        "$n.up_high_div10",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_high_upZ1Pts",
      "op": "math.mul",
      "args": [
        "$n.up_high_upZ1",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "up_high_rem",
      "op": "math.sub",
      "args": [
        "$n.up_high_def",
        "$n.up_high_upZ1Pts"
      ]
    },
    {
      "id": "up_high_remNeedH",
      "op": "math.divRound",
      "args": [
        "$n.up_high_rem",
        {
          "int": "5"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_high_half",
      "op": "math.min",
      "args": [
        "$n.up_high_remNeedH",
        "$in.saudiHalf"
      ]
    },
    {
      "id": "up_high_zLeft",
      "op": "logic.lt",
      "args": [
        "$n.up_high_upZ1",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_high_hShort",
      "op": "logic.gt",
      "args": [
        "$n.up_high_rem",
        "$n.hCapTenths"
      ]
    },
    {
      "id": "up_high_takeZ2",
      "op": "logic.and",
      "args": [
        "$n.up_high_zLeft",
        "$n.up_high_hShort"
      ]
    },
    {
      "id": "up_high_upZ2",
      "op": "logic.if",
      "args": [
        "$n.up_high_takeZ2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "up_high_zero",
      "op": "math.add",
      "args": [
        "$n.up_high_upZ1",
        "$n.up_high_upZ2"
      ]
    },
    {
      "id": "up_high_possible",
      "op": "logic.gte",
      "args": [
        "$n.totalUpgradeCapTenths",
        "$n.up_high_def"
      ]
    },
    {
      "id": "up_high_hMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_high_half",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "up_high_zMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_high_zero",
        "$n.stepPerZeroMinHalalas"
      ]
    },
    {
      "id": "up_high_minCost",
      "op": "math.add",
      "args": [
        "$n.up_high_hMinCost",
        "$n.up_high_zMinCost"
      ]
    },
    {
      "id": "up_high_maxHalf",
      "op": "math.mul",
      "args": [
        "$n.up_high_half",
        "$n.stepPerHalfHalalas"
      ]
    },
    {
      "id": "up_plat_rhs",
      "op": "math.mul",
      "args": [
        "$n.platinumBps",
        "$n.totalWorkforce"
      ]
    },
    {
      "id": "up_plat_minW",
      "op": "math.divRound",
      "args": [
        "$n.up_plat_rhs",
        {
          "int": "1000"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_plat_rawDef",
      "op": "math.sub",
      "args": [
        "$n.up_plat_minW",
        "$n.weightedTenths"
      ]
    },
    {
      "id": "up_plat_def",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.up_plat_rawDef"
      ]
    },
    {
      "id": "up_plat_div10",
      "op": "math.divRound",
      "args": [
        "$n.up_plat_def",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "up_plat_upZ1",
      "op": "math.min",
      "args": [
        "$n.up_plat_div10",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_plat_upZ1Pts",
      "op": "math.mul",
      "args": [
        "$n.up_plat_upZ1",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "up_plat_rem",
      "op": "math.sub",
      "args": [
        "$n.up_plat_def",
        "$n.up_plat_upZ1Pts"
      ]
    },
    {
      "id": "up_plat_remNeedH",
      "op": "math.divRound",
      "args": [
        "$n.up_plat_rem",
        {
          "int": "5"
        }
      ],
      "rounding": "CEIL"
    },
    {
      "id": "up_plat_half",
      "op": "math.min",
      "args": [
        "$n.up_plat_remNeedH",
        "$in.saudiHalf"
      ]
    },
    {
      "id": "up_plat_zLeft",
      "op": "logic.lt",
      "args": [
        "$n.up_plat_upZ1",
        "$in.saudiZero"
      ]
    },
    {
      "id": "up_plat_hShort",
      "op": "logic.gt",
      "args": [
        "$n.up_plat_rem",
        "$n.hCapTenths"
      ]
    },
    {
      "id": "up_plat_takeZ2",
      "op": "logic.and",
      "args": [
        "$n.up_plat_zLeft",
        "$n.up_plat_hShort"
      ]
    },
    {
      "id": "up_plat_upZ2",
      "op": "logic.if",
      "args": [
        "$n.up_plat_takeZ2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "up_plat_zero",
      "op": "math.add",
      "args": [
        "$n.up_plat_upZ1",
        "$n.up_plat_upZ2"
      ]
    },
    {
      "id": "up_plat_possible",
      "op": "logic.gte",
      "args": [
        "$n.totalUpgradeCapTenths",
        "$n.up_plat_def"
      ]
    },
    {
      "id": "up_plat_hMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_plat_half",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "up_plat_zMinCost",
      "op": "math.mul",
      "args": [
        "$n.up_plat_zero",
        "$n.stepPerZeroMinHalalas"
      ]
    },
    {
      "id": "up_plat_minCost",
      "op": "math.add",
      "args": [
        "$n.up_plat_hMinCost",
        "$n.up_plat_zMinCost"
      ]
    },
    {
      "id": "up_plat_maxHalf",
      "op": "math.mul",
      "args": [
        "$n.up_plat_half",
        "$n.stepPerHalfHalalas"
      ]
    },
    {
      "id": "upSel01_def",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_def",
        "$n.up_low_def"
      ]
    },
    {
      "id": "upSel23_def",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_def",
        "$n.up_high_def"
      ]
    },
    {
      "id": "upSel03_def",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_def",
        "$n.upSel01_def"
      ]
    },
    {
      "id": "upgradeNeededTenths",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.upSel03_def"
      ]
    },
    {
      "id": "upSel01_zero",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_zero",
        "$n.up_low_zero"
      ]
    },
    {
      "id": "upSel23_zero",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_zero",
        "$n.up_high_zero"
      ]
    },
    {
      "id": "upSel03_zero",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_zero",
        "$n.upSel01_zero"
      ]
    },
    {
      "id": "upgradeZero",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.upSel03_zero"
      ]
    },
    {
      "id": "upSel01_half",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_half",
        "$n.up_low_half"
      ]
    },
    {
      "id": "upSel23_half",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_half",
        "$n.up_high_half"
      ]
    },
    {
      "id": "upSel03_half",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_half",
        "$n.upSel01_half"
      ]
    },
    {
      "id": "upgradeHalf",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.upSel03_half"
      ]
    },
    {
      "id": "upSel01_possible",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_possible",
        "$n.up_low_possible"
      ]
    },
    {
      "id": "upSel23_possible",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_possible",
        "$n.up_high_possible"
      ]
    },
    {
      "id": "upSel03_possible",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_possible",
        "$n.upSel01_possible"
      ]
    },
    {
      "id": "upgradePossible",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "literal": true
        },
        "$n.upSel03_possible"
      ]
    },
    {
      "id": "upSel01_minCost",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_minCost",
        "$n.up_low_minCost"
      ]
    },
    {
      "id": "upSel23_minCost",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_minCost",
        "$n.up_high_minCost"
      ]
    },
    {
      "id": "upSel03_minCost",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_minCost",
        "$n.upSel01_minCost"
      ]
    },
    {
      "id": "upgradeMinMonthlyCostHalalas",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.upSel03_minCost"
      ]
    },
    {
      "id": "upSel01_maxHalf",
      "op": "logic.if",
      "args": [
        "$n.isLowRaw",
        "$n.up_mid_maxHalf",
        "$n.up_low_maxHalf"
      ]
    },
    {
      "id": "upSel23_maxHalf",
      "op": "logic.if",
      "args": [
        "$n.isHighRaw",
        "$n.up_plat_maxHalf",
        "$n.up_high_maxHalf"
      ]
    },
    {
      "id": "upSel03_maxHalf",
      "op": "logic.if",
      "args": [
        "$n.isMidRaw",
        "$n.upSel23_maxHalf",
        "$n.upSel01_maxHalf"
      ]
    },
    {
      "id": "upgradeMaxHalfCostHalalas",
      "op": "logic.if",
      "args": [
        "$n.isPlat",
        {
          "int": "0"
        },
        "$n.upSel03_maxHalf"
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalSaudis",
      "ref": "$n.totalSaudis",
      "type": "integer"
    },
    {
      "id": "totalWorkforce",
      "ref": "$n.totalWorkforce",
      "type": "integer"
    },
    {
      "id": "disabledCap",
      "ref": "$n.disabledCap",
      "type": "integer"
    },
    {
      "id": "disabledAt4x",
      "ref": "$n.disabledAt4x",
      "type": "integer"
    },
    {
      "id": "disabledAt1x",
      "ref": "$n.disabledAt1x",
      "type": "integer"
    },
    {
      "id": "fullPtsTenths",
      "ref": "$n.fullPtsTenths",
      "type": "integer"
    },
    {
      "id": "halfPtsTenths",
      "ref": "$n.halfPtsTenths",
      "type": "integer"
    },
    {
      "id": "disabledPtsTenths",
      "ref": "$n.disabledPtsTenths",
      "type": "integer"
    },
    {
      "id": "partTimePtsTenths",
      "ref": "$n.partTimePtsTenths",
      "type": "integer"
    },
    {
      "id": "weightedTenths",
      "ref": "$n.weightedTenths",
      "type": "integer"
    },
    {
      "id": "lowGreenBps",
      "ref": "$n.lowGreenBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "midGreenBps",
      "ref": "$n.midGreenBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "highGreenBps",
      "ref": "$n.highGreenBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "platinumBps",
      "ref": "$n.platinumBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "rateBps",
      "ref": "$n.rateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "bandCode",
      "ref": "$n.bandCode",
      "type": "integer"
    },
    {
      "id": "band",
      "ref": "$n.band",
      "type": "text"
    },
    {
      "id": "nextBand",
      "ref": "$n.nextBand",
      "type": "text"
    },
    {
      "id": "nextTargetBps",
      "ref": "$n.nextTargetBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "hiresForNextPossible",
      "ref": "$n.hiresForNextPossible",
      "type": "boolean"
    },
    {
      "id": "hiresForNext",
      "ref": "$n.hiresForNext",
      "type": "integer"
    },
    {
      "id": "hiresForMidGreen",
      "ref": "$n.hiresForMidGreen",
      "type": "integer"
    },
    {
      "id": "hiresForTargetPossible",
      "ref": "$n.hiresForTargetPossible",
      "type": "boolean"
    },
    {
      "id": "hiresForTarget",
      "ref": "$n.hiresForTarget",
      "type": "integer"
    },
    {
      "id": "expatHeadroomLow",
      "ref": "$n.expatHeadroomLow",
      "type": "integer"
    },
    {
      "id": "expatHeadroomMid",
      "ref": "$n.expatHeadroomMid",
      "type": "integer"
    },
    {
      "id": "fullMinHalalas",
      "ref": "$n.fullMinHalalas",
      "type": "money"
    },
    {
      "id": "halfMinHalalas",
      "ref": "$n.halfMinHalalas",
      "type": "money"
    },
    {
      "id": "wageTier",
      "ref": "$n.wageTier",
      "type": "text"
    },
    {
      "id": "wageWeightTenths",
      "ref": "$n.wageWeightTenths",
      "type": "integer"
    },
    {
      "id": "wageGapToHalfHalalas",
      "ref": "$n.wageGapToHalfHalalas",
      "type": "money"
    },
    {
      "id": "wageGapToFullHalalas",
      "ref": "$n.wageGapToFullHalalas",
      "type": "money"
    },
    {
      "id": "upgradePossible",
      "ref": "$n.upgradePossible",
      "type": "boolean"
    },
    {
      "id": "upgradeZero",
      "ref": "$n.upgradeZero",
      "type": "integer"
    },
    {
      "id": "upgradeHalf",
      "ref": "$n.upgradeHalf",
      "type": "integer"
    },
    {
      "id": "upgradeNeededTenths",
      "ref": "$n.upgradeNeededTenths",
      "type": "integer"
    },
    {
      "id": "upgradeMinMonthlyCostHalalas",
      "ref": "$n.upgradeMinMonthlyCostHalalas",
      "type": "money"
    },
    {
      "id": "upgradeMaxHalfCostHalalas",
      "ref": "$n.upgradeMaxHalfCostHalalas",
      "type": "money"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "rateBps",
          "band",
          "weightedTenths",
          "hiresForNext"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "workforce",
      "result",
      "cutoffs"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "SA-NIT-CASE1-20-5FULL",
      "SA-NIT-CASE2-20-4HALF",
      "SA-NIT-CASE3-20-2ZERO",
      "SA-NIT-CASE4-10-2FULL-2HALF",
      "SA-NIT-CASE5-HIRES-TARGET-30",
      "SA-NIT-RIYADH-RETAIL-SAMPLE",
      "SA-NIT-RED-CUSTOM-NO-UPGRADE",
      "SA-NIT-DISABLED-4X-CAP-10PCT",
      "SA-NIT-DISABLED-SMALL-ENTITY-CAP1",
      "SA-NIT-PART-TIME-0P5X",
      "SA-NIT-WAGE-CURRENT-BOUNDARIES",
      "SA-NIT-WAGE-2027-PREVIEW",
      "SA-NIT-UPGRADE-HALF-FIRST",
      "SA-NIT-EXPAT-HEADROOM-ZERO-FLOOR"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
