const mockCityData = {
  "traffic": [
    { "zone": "Central Business District", "congestionPercent": 78, "vehicleCount": 2480, "avgSpeedKph": 18 },
    { "zone": "Koramangala", "congestionPercent": 64, "vehicleCount": 1925, "avgSpeedKph": 24 },
    { "zone": "Whitefield", "congestionPercent": 71, "vehicleCount": 2260, "avgSpeedKph": 22 },
    { "zone": "Indiranagar", "congestionPercent": 59, "vehicleCount": 1610, "avgSpeedKph": 27 },
    { "zone": "Electronic City", "congestionPercent": 68, "vehicleCount": 2145, "avgSpeedKph": 21 },
    { "zone": "Yelahanka", "congestionPercent": 42, "vehicleCount": 1190, "avgSpeedKph": 34 }
  ],
  "airQuality": [
    { "zone": "Central Business District", "aqi": 132, "pm25": 58, "co2": 472 },
    { "zone": "Koramangala", "aqi": 118, "pm25": 49, "co2": 441 },
    { "zone": "Whitefield", "aqi": 126, "pm25": 54, "co2": 463 },
    { "zone": "Indiranagar", "aqi": 109, "pm25": 44, "co2": 425 },
    { "zone": "Electronic City", "aqi": 121, "pm25": 51, "co2": 455 },
    { "zone": "Yelahanka", "aqi": 88, "pm25": 32, "co2": 396 }
  ],
  "energy": [
    { "hour": "00:00", "usageMw": 248 },
    { "hour": "01:00", "usageMw": 236 },
    { "hour": "02:00", "usageMw": 228 },
    { "hour": "03:00", "usageMw": 221 },
    { "hour": "04:00", "usageMw": 218 },
    { "hour": "05:00", "usageMw": 230 },
    { "hour": "06:00", "usageMw": 258 },
    { "hour": "07:00", "usageMw": 289 },
    { "hour": "08:00", "usageMw": 318 },
    { "hour": "09:00", "usageMw": 336 },
    { "hour": "10:00", "usageMw": 344 },
    { "hour": "11:00", "usageMw": 351 },
    { "hour": "12:00", "usageMw": 362 },
    { "hour": "13:00", "usageMw": 369 },
    { "hour": "14:00", "usageMw": 374 },
    { "hour": "15:00", "usageMw": 381 },
    { "hour": "16:00", "usageMw": 395 },
    { "hour": "17:00", "usageMw": 406 },
    { "hour": "18:00", "usageMw": 419 },
    { "hour": "19:00", "usageMw": 427 },
    { "hour": "20:00", "usageMw": 416 },
    { "hour": "21:00", "usageMw": 388 },
    { "hour": "22:00", "usageMw": 342 },
    { "hour": "23:00", "usageMw": 291 }
  ],
  "water": [
    { "district": "North District", "dailyConsumptionLiters": 1820000 },
    { "district": "South District", "dailyConsumptionLiters": 1965000 },
    { "district": "East District", "dailyConsumptionLiters": 1748000 },
    { "district": "West District", "dailyConsumptionLiters": 1684000 },
    { "district": "Central District", "dailyConsumptionLiters": 2076000 },
    { "district": "Outer Ring District", "dailyConsumptionLiters": 1589000 }
  ],
  "waste": [
    { "ward": "Ward 01", "status": "Collected" },
    { "ward": "Ward 02", "status": "Pending" },
    { "ward": "Ward 03", "status": "Collected" },
    { "ward": "Ward 04", "status": "Overdue" },
    { "ward": "Ward 05", "status": "Pending" },
    { "ward": "Ward 06", "status": "Collected" }
  ]
};

export default mockCityData;
export { mockCityData };
