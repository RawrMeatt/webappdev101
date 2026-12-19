const districtDefinitions = {
  mueang_phayao: { name: "Mueang Phayao District", nameTh: "อำเภอเมืองพะเยา", province: "Phayao", latitude: 19.1664, longitude: 99.9019 },
  chun: { name: "Chun District", nameTh: "อำเภอจุน", province: "Phayao", latitude: 19.3328, longitude: 100.1318 },
  chiang_kham: { name: "Chiang Kham District", nameTh: "อำเภอเชียงคำ", province: "Phayao", latitude: 19.5638, longitude: 100.3009 },
  chiang_muan: { name: "Chiang Muan District", nameTh: "อำเภอเชียงม่วน", province: "Phayao", latitude: 18.9242, longitude: 100.2459 },
  dok_khamtai: { name: "Dok Khamtai District", nameTh: "อำเภอดอกคำใต้", province: "Phayao", latitude: 19.1613, longitude: 99.9953 },
  pong: { name: "Pong District", nameTh: "อำเภอปง", province: "Phayao", latitude: 19.1494, longitude: 100.2776 },
  mae_chai: { name: "Mae Chai District", nameTh: "อำเภอแม่ใจ", province: "Phayao", latitude: 19.3431, longitude: 99.8149 },
  phu_sang: { name: "Phu Sang District", nameTh: "อำเภอภูซาง", province: "Phayao", latitude: 19.5635, longitude: 100.4498 },
  phu_kamyao: { name: "Phu Kamyao District", nameTh: "อำเภอภูกามยาว", province: "Phayao", latitude: 19.1969, longitude: 99.9697 },
  mueang_chonburi: { name: "Mueang Chonburi District", nameTh: "อำเภอเมืองชลบุรี", province: "Chonburi", latitude: 13.3622, longitude: 100.98345 },
  ban_bueng: { name: "Ban Bueng District", nameTh: "อำเภอบ้านบึง", province: "Chonburi", latitude: 13.31191, longitude: 101.11271 },
  nong_yai: { name: "Nong Yai District", nameTh: "อำเภอหนองใหญ่", province: "Chonburi", latitude: 13.15415, longitude: 101.37206 },
  bang_lamung: { name: "Bang Lamung District", nameTh: "อำเภอบางละมุง", province: "Chonburi", latitude: 13.04704, longitude: 100.92891 },
  phan_thong: { name: "Phan Thong District", nameTh: "อำเภอพานทอง", province: "Chonburi", latitude: 13.46997, longitude: 101.0931 },
  phanat_nikhom: { name: "Phanat Nikhom District", nameTh: "อำเภอพนัสนิคม", province: "Chonburi", latitude: 13.44655, longitude: 101.18454 },
  si_racha: { name: "Si Racha District", nameTh: "อำเภอศรีราชา", province: "Chonburi", latitude: 13.17283, longitude: 100.93159 },
  ko_sichang: { name: "Ko Sichang District", nameTh: "อำเภอเกาะสีชัง", province: "Chonburi", latitude: 13.14991, longitude: 100.81061 },
  sattahip: { name: "Sattahip District", nameTh: "อำเภอสัตหีบ", province: "Chonburi", latitude: 12.66629, longitude: 100.90179 },
  bo_thong: { name: "Bo Thong District", nameTh: "อำเภอบ่อทอง", province: "Chonburi", latitude: 13.27886, longitude: 101.44187 },
  ko_chan: { name: "Ko Chan District", nameTh: "อำเภอเกาะจันทร์", province: "Chonburi", latitude: 13.41595, longitude: 101.33489 }
};

const translations = {
  en: {
    pageTitle: "Air Today — PM2.5 Forecast",
    pageDescription: "Explore historical air quality and daily PM2.5 forecasts.",
    brandHome: "Air Today home",
    brand: "Air Today",
    dashboard: "Daily air quality dashboard",
    updating: "Updating...",
    tagline: "Know the air. Plan your day.",
    heading: "How is the air today",
    headingPunctuation: "?",
    intro: "Explore historical air quality and the PM2.5 forecast for the next 3 days.",
    chooseLocation: "Choose a forecast location",
    province: "Province",
    phayao: "Phayao",
    chonburi: "Chonburi",
    chooseProvince: "Choose a province",
    district: "District",
    chooseDistrict: "Choose a district",
    language: "Language",
    chooseLanguage: "Choose a language",
    summary: "Air quality summary",
    latestPM: "Latest PM2.5",
    liveOpenMeteo: "Live data from Open-Meteo",
    calculating: "Calculating...",
    pmLevel: "PM2.5 level",
    good: "Good",
    moderate: "Moderate",
    sensitive: "May affect sensitive groups",
    unhealthy: "Unhealthy",
    unhealthySensitive: "Unhealthy for sensitive groups",
    veryUnhealthy: "Very unhealthy",
    tomorrow: "Tomorrow's forecast",
    calculatedWithARIMA: "Calculated with ARIMA",
    weeklyAverage: "7-day average",
    averageFromHistorical: "Average from historical data",
    chartTitle: "PM2.5 trend",
    dateRange: "Historical date range",
    days7: "7 days",
    days14: "14 days",
    days30: "30 days",
    historicalData: "Historical data",
    forecast: "Forecast",
    threeDayForecast: "3-day forecast",
    chartAria: "Historical and forecast PM2.5 chart",
    chartFootnote: "The dashed line separates historical data from the forecast.",
    latestReading: "Latest reading",
    arimaDescription: "ARIMA(2,1,1) · Based on historical PM2.5 data",
    dataLog: "DATA LOG",
    dataTable: "PM2.5 data table",
    liveData: "Live data from Open-Meteo",
    tableDataType: "Table data type",
    all: "All",
    historical: "Historical",
    date: "Date",
    type: "Type",
    temperature: "Temperature (°C)",
    humidity: "Humidity (%)",
    wind: "Wind (km/h)",
    rain: "Rain (mm)",
    airQuality: "Air quality",
    footerDisclaimer: "Data is provided by Open-Meteo's air quality model for the selected district. It is not a direct measurement from a ground monitoring station.",
    aboutData: "About this data",
    close: "Close",
    aboutForecast: "About the forecast",
    prototypeData: "Prototype data",
    aboutParagraph1: "This website retrieves air quality data from the Open-Meteo Air Quality API for districts in Phayao and Chonburi provinces.",
    aboutParagraph2: "Data and forecasts are model-based, not direct readings from ground sensors, and should not be treated as official health warnings.",
    gotIt: "Got it",
    loadingData: "Loading data...",
    loadingLocation: "{district}, {province} · Loading live data",
    liveLocation: "{district}, {province} · Live data from Open-Meteo",
    updatedAt: "Updated {time}",
    unableToLoad: "{district}, {province} · Unable to load data",
    retrievalFailed: "Data retrieval failed",
    apiFailure: "Unable to connect to the API.",
    observedDate: "Observed · {date}",
    arimaForecast: "{quality} · ARIMA forecast",
    averageLast7: "Calculated from the last 7 days",
    tomorrowLabel: "Tomorrow",
    inTwoDays: "In 2 days",
    inThreeDays: "In 3 days",
    trendUp: "↑ Up {value}",
    trendDown: "↓ Down {value}",
    trendSame: "→ About the same",
    weatherSummary: "{temperature}°C · Humidity {humidity}% · Wind {wind} km/h",
    weatherUnavailable: "Weather data unavailable",
    chartForDistrict: "PM2.5 trend for {district}",
    forecastDivider: "Forecast",
    historyPoint: "Historical",
    noData: "No data in this category.",
    districtSource: "{district}, {province} · Open-Meteo",
    loadingError: "Unable to load data: {message}",
    pmDataError: "Unable to retrieve PM2.5 data from Open-Meteo ({status})",
    weatherDataError: "Unable to retrieve weather data from Open-Meteo ({status})",
    noPmData: "No PM2.5 data is available for this location.",
    noCurrentPmData: "No current PM2.5 reading is available."
  },
  th: {
    pageTitle: "ฝุ่นวันนี้ — พยากรณ์ PM2.5",
    pageDescription: "ติดตามข้อมูลย้อนหลังและดูแนวโน้มคาดการณ์ PM2.5 รายวัน",
    brandHome: "ฝุ่นวันนี้ หน้าหลัก",
    brand: "ฝุ่นวันนี้",
    dashboard: "แดชบอร์ดข้อมูลรายวัน",
    updating: "กำลังอัปเดต...",
    tagline: "รู้ทันอากาศ วางแผนได้ทุกวัน",
    heading: "วันนี้อากาศเป็นอย่างไร",
    headingPunctuation: ".",
    intro: "เช็กค่าฝุ่นย้อนหลัง พร้อมดูแนวโน้ม PM2.5 ล่วงหน้า 3 วัน",
    chooseLocation: "เลือกพื้นที่พยากรณ์",
    province: "จังหวัด",
    phayao: "พะเยา",
    chonburi: "ชลบุรี",
    chooseProvince: "เลือกจังหวัด",
    district: "อำเภอ",
    chooseDistrict: "เลือกอำเภอ",
    language: "ภาษา",
    chooseLanguage: "เลือกภาษา",
    summary: "สรุปคุณภาพอากาศ",
    latestPM: "ค่าฝุ่นล่าสุด",
    liveOpenMeteo: "ข้อมูลจริงจาก Open-Meteo",
    calculating: "กำลังคำนวณ",
    pmLevel: "ระดับค่าฝุ่น",
    good: "ดี",
    moderate: "ปานกลาง",
    sensitive: "เริ่มมีผลกระทบ",
    unhealthy: "มีผลกระทบ",
    unhealthySensitive: "เริ่มมีผลกระทบต่อสุขภาพ",
    veryUnhealthy: "มีผลกระทบต่อสุขภาพมาก",
    tomorrow: "คาดการณ์พรุ่งนี้",
    calculatedWithARIMA: "คำนวณด้วย ARIMA",
    weeklyAverage: "เฉลี่ยย้อนหลัง 7 วัน",
    averageFromHistorical: "ค่าเฉลี่ยจากข้อมูลย้อนหลัง",
    chartTitle: "แนวโน้มค่าฝุ่น PM2.5",
    dateRange: "ช่วงเวลาข้อมูลย้อนหลัง",
    days7: "7 วัน",
    days14: "14 วัน",
    days30: "30 วัน",
    historicalData: "ข้อมูลย้อนหลัง",
    forecast: "คาดการณ์",
    threeDayForecast: "คาดการณ์ 3 วัน",
    chartAria: "กราฟค่าฝุ่นย้อนหลังและคาดการณ์",
    chartFootnote: "เส้นประแบ่งระหว่างข้อมูลย้อนหลังกับค่าคาดการณ์",
    latestReading: "ข้อมูลล่าสุด",
    arimaDescription: "ARIMA(2,1,1) · วิเคราะห์ข้อมูล PM2.5 ย้อนหลัง",
    dataLog: "รายการข้อมูล",
    dataTable: "ตารางข้อมูล PM2.5",
    liveData: "ข้อมูลจริงจาก Open-Meteo",
    tableDataType: "ประเภทข้อมูลตาราง",
    all: "ทั้งหมด",
    historical: "ย้อนหลัง",
    date: "วันที่",
    type: "ประเภท",
    temperature: "อุณหภูมิ (°C)",
    humidity: "ความชื้น (%)",
    wind: "ลม (km/h)",
    rain: "ฝน (mm)",
    airQuality: "ระดับคุณภาพอากาศ",
    footerDisclaimer: "ข้อมูลจากแบบจำลองคุณภาพอากาศ Open-Meteo ตามพิกัดอำเภอที่เลือก ไม่ใช่ค่าจากสถานีตรวจวัดภาคพื้นดินโดยตรง",
    aboutData: "เกี่ยวกับข้อมูล",
    close: "ปิด",
    aboutForecast: "เกี่ยวกับการพยากรณ์",
    prototypeData: "ข้อมูลสาธิตสำหรับต้นแบบ",
    aboutParagraph1: "เว็บไซต์ดึงข้อมูลคุณภาพอากาศจาก Open-Meteo Air Quality API ตามพิกัดอำเภอในจังหวัดพะเยาและจังหวัดชลบุรี",
    aboutParagraph2: "ข้อมูลและค่าคาดการณ์เป็นข้อมูลแบบจำลอง ไม่ได้มาจากเครื่องตรวจวัดภาคพื้นดินโดยตรง จึงไม่ใช่คำเตือนด้านสุขภาพอย่างเป็นทางการ",
    gotIt: "เข้าใจแล้ว",
    loadingData: "กำลังดึงข้อมูล",
    loadingLocation: "{district}, จังหวัด{province} · กำลังดึงข้อมูลจริง",
    liveLocation: "{district}, จังหวัด{province} · ข้อมูลจริงจาก Open-Meteo",
    updatedAt: "อัปเดต {time} น.",
    unableToLoad: "{district}, จังหวัด{province} · ไม่สามารถดึงข้อมูล",
    retrievalFailed: "ดึงข้อมูลไม่สำเร็จ",
    apiFailure: "ไม่สามารถเชื่อมต่อ API ได้",
    observedDate: "ข้อมูลจริง · {date}",
    arimaForecast: "{quality} · คำนวณด้วย ARIMA",
    averageLast7: "คำนวณจาก 7 วันล่าสุด",
    tomorrowLabel: "พรุ่งนี้",
    inTwoDays: "อีก 2 วัน",
    inThreeDays: "อีก 3 วัน",
    trendUp: "↑ เพิ่ม {value}",
    trendDown: "↓ ลด {value}",
    trendSame: "→ ใกล้เคียงเดิม",
    weatherSummary: "{temperature}°C · ชื้น {humidity}% · ลม {wind} km/h",
    weatherUnavailable: "ไม่มีข้อมูลสภาพอากาศ",
    chartForDistrict: "แนวโน้ม PM2.5 {district}",
    forecastDivider: "คาดการณ์",
    historyPoint: "ข้อมูลจริงย้อนหลัง",
    noData: "ไม่มีข้อมูลในหมวดนี้",
    districtSource: "{district}, จังหวัด{province} · Open-Meteo",
    loadingError: "ไม่สามารถดึงข้อมูลได้: {message}",
    pmDataError: "ไม่สามารถดึงข้อมูลฝุ่นจาก Open-Meteo ({status})",
    weatherDataError: "ไม่สามารถดึงข้อมูลอากาศจาก Open-Meteo ({status})",
    noPmData: "ไม่มีข้อมูล PM2.5 สำหรับพื้นที่นี้",
    noCurrentPmData: "ยังไม่มีค่าฝุ่นปัจจุบัน"
  }
};

const state = {
  language: "en",
  province: "Phayao",
  district: "mueang_phayao",
  days: 14,
  tableMode: "combined",
  tableRows: [],
  lastUpdate: null,
  lastData: null,
  loadError: null
};
const $ = (selector) => document.querySelector(selector);
const chart = $("#trend-chart");
const tooltip = $("#chart-tooltip");
const yAxis = $("#chart-y-axis");
let chartValues = [];
let chartPredictions = [];

function t(key, values = {}) {
  const message = translations[state.language][key];
  return message.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function districtName(district) {
  return state.language === "th" ? district.nameTh : district.name;
}

function provinceName(province) {
  if (state.language === "en") return province;
  return province === "Phayao" ? "พะเยา" : "ชลบุรี";
}

function formatLocale() {
  return state.language === "th" ? "th-TH" : "en-GB";
}

function dayDate(offset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date;
}

function formatDate(date, options = { day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat(formatLocale(), options).format(date);
}

function fullDate(date) {
  return new Intl.DateTimeFormat(formatLocale(), { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function thailandDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function thailandHourKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}`;
}

async function fetchDistrictAirQuality(district) {
  const airParams = new URLSearchParams({
    latitude: String(district.latitude),
    longitude: String(district.longitude),
    hourly: "pm2_5",
    past_days: "29",
    forecast_days: "4",
    timezone: "Asia/Bangkok"
  });
  const weatherParams = new URLSearchParams({
    latitude: String(district.latitude),
    longitude: String(district.longitude),
    hourly: "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation",
    past_days: "29",
    forecast_days: "4",
    timezone: "Asia/Bangkok"
  });
  const [airResponse, weatherResponse] = await Promise.all([
    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${airParams}`, { cache: "no-store" }),
    fetch(`https://api.open-meteo.com/v1/forecast?${weatherParams}`, { cache: "no-store" })
  ]);
  if (!airResponse.ok) throw new Error(t("pmDataError", { status: airResponse.status }));
  if (!weatherResponse.ok) throw new Error(t("weatherDataError", { status: weatherResponse.status }));
  const [data, weatherData] = await Promise.all([airResponse.json(), weatherResponse.json()]);

  const hourly = data.hourly?.time?.map((time, index) => ({
    time,
    value: data.hourly.pm2_5[index]
  })).filter((item) => Number.isFinite(item.value)) ?? [];
  if (!hourly.length) throw new Error(t("noPmData"));

  const currentTime = thailandHourKey().slice(0, 13);
  const currentItems = hourly.filter((item) => item.time.slice(0, 13) <= currentTime);
  const current = currentItems.at(-1)?.value;
  if (!Number.isFinite(current)) throw new Error(t("noCurrentPmData"));

  const todayKey = thailandDateKey();
  const daily = new Map();
  hourly.forEach((item) => {
    const dateKey = item.time.slice(0, 10);
    if (dateKey > todayKey) return;
    if (!daily.has(dateKey)) daily.set(dateKey, []);
    daily.get(dateKey).push(item.value);
  });
  const historicalEntries = [...daily.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-30);
  const historical = historicalEntries.map(([, values]) =>
    Math.round(values.reduce((sum, value) => sum + value, 0) / values.length * 10) / 10
  );

  const weatherDaily = new Map();
  const weatherTimes = weatherData.hourly?.time ?? [];
  weatherTimes.forEach((time, index) => {
    const dateKey = time.slice(0, 10);
    if (!weatherDaily.has(dateKey)) {
      weatherDaily.set(dateKey, { temperature: [], humidity: [], wind: [], rain: [] });
    }
    const bucket = weatherDaily.get(dateKey);
    if (Number.isFinite(weatherData.hourly.temperature_2m[index])) bucket.temperature.push(weatherData.hourly.temperature_2m[index]);
    if (Number.isFinite(weatherData.hourly.relative_humidity_2m[index])) bucket.humidity.push(weatherData.hourly.relative_humidity_2m[index]);
    if (Number.isFinite(weatherData.hourly.wind_speed_10m[index])) bucket.wind.push(weatherData.hourly.wind_speed_10m[index]);
    if (Number.isFinite(weatherData.hourly.precipitation[index])) bucket.rain.push(weatherData.hourly.precipitation[index]);
  });
  function dailyWeatherAverage(dateKey) {
    const bucket = weatherDaily.get(dateKey);
    if (!bucket) return null;
    const average = (values) => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
    return {
      temperature: average(bucket.temperature),
      humidity: average(bucket.humidity),
      wind: average(bucket.wind),
      rain: bucket.rain.length ? bucket.rain.reduce((sum, value) => sum + value, 0) : null
    };
  }
  const historicalWeather = historicalEntries.map(([date]) => dailyWeatherAverage(date)).filter(Boolean);

  const forecastDaily = new Map();
  hourly.forEach((item) => {
    const dateKey = item.time.slice(0, 10);
    if (dateKey <= todayKey) return;
    if (!forecastDaily.has(dateKey)) forecastDaily.set(dateKey, []);
    forecastDaily.get(dateKey).push(item.value);
  });
  const forecastEntries = [...forecastDaily.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(0, 3);
  const predictionWeather = forecastEntries.map(([date]) => dailyWeatherAverage(date)).filter(Boolean);
  const predictions = forecastARIMA(historical);

  return {
    historical,
    historicalDates: historicalEntries.map(([date]) => date),
    predictions,
    predictionDates: forecastEntries.map(([date]) => date),
    historicalWeather,
    predictionWeather,
    model: "ARIMA(2,1,1)",
    current,
    source: "Open-Meteo"
  };
}

function dateFromKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function solveLinearSystem(matrix, vector) {
  const size = vector.length;
  const augmented = matrix.map((row, index) => [...row, vector[index]]);
  for (let column = 0; column < size; column++) {
    let pivot = column;
    for (let row = column + 1; row < size; row++) {
      if (Math.abs(augmented[row][column]) > Math.abs(augmented[pivot][column])) pivot = row;
    }
    if (Math.abs(augmented[pivot][column]) < 1e-10) continue;
    [augmented[column], augmented[pivot]] = [augmented[pivot], augmented[column]];
    const divisor = augmented[column][column];
    for (let index = column; index <= size; index++) augmented[column][index] /= divisor;
    for (let row = 0; row < size; row++) {
      if (row === column) continue;
      const factor = augmented[row][column];
      for (let index = column; index <= size; index++) augmented[row][index] -= factor * augmented[column][index];
    }
  }
  return augmented.map((row) => row[size]);
}

function fitRidgeRegression(features, targets) {
  const width = features[0].length;
  const matrix = Array.from({ length: width }, () => Array(width).fill(0));
  const vector = Array(width).fill(0);
  features.forEach((row, index) => {
    row.forEach((value, column) => {
      vector[column] += value * targets[index];
      for (let other = 0; other < width; other++) matrix[column][other] += value * row[other];
    });
  });
  for (let index = 1; index < width; index++) matrix[index][index] += 0.02;
  return solveLinearSystem(matrix, vector);
}

function forecastARIMA(values) {
  const differences = values.slice(1).map((value, index) => value - values[index]);
  const residuals = Array(differences.length).fill(0);
  let coefficients = [0, 0, 0, 0];
  const trainingIndexes = differences.map((_, index) => index).filter((index) => index >= 2);

  if (trainingIndexes.length >= 4) {
    for (let iteration = 0; iteration < 30; iteration++) {
      const features = trainingIndexes.map((index) => [
        1,
        differences[index - 1],
        differences[index - 2],
        residuals[index - 1]
      ]);
      const targets = trainingIndexes.map((index) => differences[index]);
      const nextCoefficients = fitRidgeRegression(features, targets);
      const nextResiduals = [...residuals];
      trainingIndexes.forEach((index, row) => {
        nextResiduals[index] = targets[row] -
          features[row].reduce((sum, value, column) => sum + value * nextCoefficients[column], 0);
      });
      const converged = nextCoefficients.every((value, index) => Math.abs(value - coefficients[index]) < 1e-6);
      coefficients = nextCoefficients;
      residuals.splice(0, residuals.length, ...nextResiduals);
      if (converged) break;
    }
  } else if (differences.length) {
    coefficients[0] = differences.reduce((sum, value) => sum + value, 0) / differences.length;
  }

  const predictions = [];
  let previousValue = values.at(-1) ?? 5;
  let previousDifference = differences.at(-1) ?? 0;
  let secondPreviousDifference = differences.at(-2) ?? 0;
  let previousResidual = residuals.at(-1) ?? 0;

  for (let step = 0; step < 3; step++) {
    const predictedDifference = coefficients[0] +
      coefficients[1] * previousDifference +
      coefficients[2] * secondPreviousDifference +
      coefficients[3] * previousResidual;
    previousValue = Math.round(Math.max(5, Math.min(500, previousValue + predictedDifference)));
    predictions.push(previousValue);
    secondPreviousDifference = previousDifference;
    previousDifference = predictedDifference;
    previousResidual = 0;
  }
  return predictions;
}

function airQuality(value) {
  if (value <= 15) return { label: t("good"), color: "#4b8c63", className: "good" };
  if (value <= 25) return { label: t("moderate"), color: "#8a9e3c", className: "fair" };
  if (value <= 37.5) return { label: t("unhealthySensitive"), color: "#bd8738", className: "moderate" };
  if (value <= 75) return { label: t("unhealthy"), color: "#c87045", className: "poor" };
  return { label: t("veryUnhealthy"), color: "#be5e5e", className: "bad" };
}

function renderSummary(values, predicted) {
  const current = values.at(-1);
  const average = values.slice(-7).reduce((sum, value) => sum + value, 0) / 7;
  const quality = airQuality(current);
  $("#current-value").innerHTML = `${current} <span>µg/m³</span>`;
  $("#current-status").textContent = quality.label;
  $("#current-status").style.color = quality.color;
  $("#current-status").style.backgroundColor = `${quality.color}18`;
  $("#latest-date").textContent = t("observedDate", { date: formatDate(dayDate(0)) });
  $("#tomorrow-value").textContent = predicted[0];
  $("#tomorrow-note").textContent = t("arimaForecast", { quality: airQuality(predicted[0]).label });
  $("#average-value").textContent = average.toFixed(1);
  $("#average-note").textContent = t("averageLast7");
  $("#scale-marker").style.left = `${Math.max(3, Math.min(97, current / 80 * 100))}%`;
}

function renderForecast(values, predictions = forecastARIMA(values), predictionWeather = []) {
  const labels = [t("tomorrowLabel"), t("inTwoDays"), t("inThreeDays")];
  const cards = predictions.map((value, index) => {
    const quality = airQuality(value);
    const previous = index === 0 ? values.at(-1) : predictions[index - 1];
    const difference = value - previous;
    const roundedDifference = Math.round(Math.abs(difference) * 10) / 10;
    const trend = difference > 0 ? t("trendUp", { value: roundedDifference }) : difference < 0 ? t("trendDown", { value: roundedDifference }) : t("trendSame");
    const date = formatDate(dayDate(index + 1), { weekday: "short", day: "numeric", month: "short" });
    const weather = predictionWeather[index];
    const weatherText = weather
      ? t("weatherSummary", {
        temperature: weather.temperature?.toFixed(1) ?? "—",
        humidity: weather.humidity?.toFixed(0) ?? "—",
        wind: weather.wind?.toFixed(1) ?? "—"
      })
      : t("weatherUnavailable");
    return `<article class="forecast-day">
      <div class="forecast-weather" aria-hidden="true">${sunIcon()}</div>
      <div class="forecast-detail"><p class="forecast-date">${labels[index]} · ${date}</p><p class="forecast-concentration">${value}<small> µg/m³</small></p><p class="forecast-status" style="color:${quality.color}">${quality.label}</p><p class="forecast-weather-text">${weatherText}</p></div>
      <span class="forecast-trend">${trend}</span>
    </article>`;
  }).join("");
  $("#forecast-grid").innerHTML = cards;
  return predictions;
}

function sunIcon() {
  return `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.2-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}

function svgPath(points) {
  return points.map((point, index) => `${index ? "L" : "M"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
}

function renderChart(values, predictions) {
  chartValues = values;
  chartPredictions = predictions;
  const shown = values.slice(-state.days);
  const historyStart = values.length - shown.length;
  chart.setAttribute("viewBox", "0 0 960 310");
  const plot = { left: 48, right: 936, top: 20, bottom: 258 };
  const allValues = [...shown, ...predictions];
  const max = Math.max(50, Math.ceil(Math.max(...allValues) / 10) * 10 + 10);
  const x = (index) => plot.left + (plot.right - plot.left) * index / (allValues.length - 1);
  const y = (value) => plot.bottom - (plot.bottom - plot.top) * value / max;
  const historyPoints = shown.map((value, index) => ({ x: x(index), y: y(value), value, offset: historyStart + index - 29, forecast: false }));
  const forecastPoints = predictions.map((value, index) => ({ x: x(shown.length + index), y: y(value), value, offset: index + 1, forecast: true }));
  const base = plot.bottom;
  const historyLine = svgPath(historyPoints);
  const forecastLine = svgPath([historyPoints.at(-1), ...forecastPoints]);
  const dividerX = (historyPoints.at(-1).x + forecastPoints[0].x) / 2;
  const yTicks = Array.from({ length: 5 }, (_, index) => Math.round(max * index / 4));
  const grid = yTicks.map((tick) => {
    const position = y(tick);
    return `<line class="chart-grid" x1="${plot.left}" y1="${position}" x2="${plot.right}" y2="${position}"/><text class="chart-y-label" x="${plot.left - 12}" y="${position + 3}" text-anchor="end">${tick}</text>`;
  }).join("");
  yAxis.innerHTML = yTicks.map((tick) => {
    const position = y(tick);
    return `<span style="top:${position}px">${tick}</span>`;
  }).join("");
  const labelCount = state.days >= 30 ? 5 : state.days >= 14 ? 6 : 4;
  const labelIndexes = Array.from({ length: labelCount }, (_, index) =>
    Math.round(index * (allValues.length - 1) / (labelCount - 1))
  );
  const spacedLabelIndexes = [labelIndexes[0]];
  labelIndexes.slice(1, -1).forEach((index) => {
    const lastIndex = spacedLabelIndexes.at(-1);
    if (x(index) - x(lastIndex) >= 110) spacedLabelIndexes.push(index);
  });
  const lastIndex = allValues.length - 1;
  if (x(lastIndex) - x(spacedLabelIndexes.at(-1)) >= 110) {
    spacedLabelIndexes.push(lastIndex);
  } else {
    spacedLabelIndexes.splice(-1, 1, lastIndex);
  }
  const labels = spacedLabelIndexes.map((index) => {
    const offset = index < shown.length ? historyStart + index - 29 : index - shown.length + 1;
    const anchor = index === 0 ? "start" : index === allValues.length - 1 ? "end" : "middle";
    return `<text class="chart-x-label" x="${x(index)}" y="${plot.bottom + 27}" text-anchor="${anchor}">${formatDate(dayDate(offset))}</text>`;
  }).join("");
  const historyArea = `${historyLine} L ${historyPoints.at(-1).x} ${base} L ${historyPoints[0].x} ${base} Z`;
  const forecastArea = `${forecastLine} L ${forecastPoints.at(-1).x} ${base} L ${historyPoints.at(-1).x} ${base} Z`;
  const points = historyPoints.map((point) => `<circle class="chart-point" cx="${point.x}" cy="${point.y}" r="4.2" tabindex="0" data-value="${point.value}" data-offset="${point.offset}" data-forecast="false"><title>${formatDate(dayDate(point.offset))}: ${point.value} µg/m³ · ${t("historyPoint")}</title></circle>`).join("");
  const projectedPoints = forecastPoints.map((point) => `<circle class="chart-forecast-point" cx="${point.x}" cy="${point.y}" r="4.8" tabindex="0" data-value="${point.value}" data-offset="${point.offset}" data-forecast="true"><title>${formatDate(dayDate(point.offset))}: ${point.value} µg/m³ · ${t("forecast")}</title></circle>`).join("");
  chart.innerHTML = `<title>${t("chartForDistrict", { district: districtName(districtDefinitions[state.district]) })}</title>
    <defs><linearGradient id="history-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6eaa8e" stop-opacity=".18"/><stop offset="100%" stop-color="#6eaa8e" stop-opacity=".015"/></linearGradient><linearGradient id="forecast-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dfa55f" stop-opacity=".16"/><stop offset="100%" stop-color="#dfa55f" stop-opacity=".01"/></linearGradient></defs>
    ${grid}<path class="chart-history-area" d="${historyArea}"/><path class="chart-forecast-area" d="${forecastArea}"/>
    <line class="chart-divider" x1="${dividerX}" y1="${plot.top}" x2="${dividerX}" y2="${plot.bottom}"/><text class="chart-divider-label" x="${dividerX + 6}" y="${plot.top + 10}">${t("forecastDivider")}</text>
    <path class="chart-history-line" d="${historyLine}"/><path class="chart-forecast-line" d="${forecastLine}"/>${points}${projectedPoints}${labels}`;
  chart.querySelectorAll("circle[data-value]").forEach((point) => {
    point.addEventListener("mouseenter", showTooltip);
    point.addEventListener("focus", showTooltip);
    point.addEventListener("mouseleave", hideTooltip);
    point.addEventListener("blur", hideTooltip);
  });
}

function showTooltip(event) {
  const point = event.currentTarget;
  const date = dayDate(Number(point.dataset.offset));
  const kind = point.dataset.forecast === "true" ? t("forecast") : t("historyPoint");
  tooltip.innerHTML = `<strong>${point.dataset.value} µg/m³</strong>${formatDate(date, { weekday: "short", day: "numeric", month: "short" })} · ${kind}`;
  tooltip.hidden = false;
  const svgRect = chart.getBoundingClientRect();
  const pointRect = point.getBoundingClientRect();
  const wrapRect = $("#chart-wrap").getBoundingClientRect();
  tooltip.style.left = `${pointRect.left - wrapRect.left + pointRect.width / 2}px`;
  tooltip.style.top = `${pointRect.top - wrapRect.top}px`;
}

function hideTooltip() {
  tooltip.hidden = true;
}

function renderDataTable() {
  const district = districtDefinitions[state.district];
  const filteredRows = getVisibleTableRows();
  const body = $("#pm-table-body");

  $("#table-source").textContent = t("districtSource", {
    district: districtName(district),
    province: provinceName(district.province)
  });
  if (!filteredRows.length) {
    body.innerHTML = `<tr><td colspan="9" class="table-error">${t("noData")}</td></tr>`;
    return;
  }

  body.innerHTML = filteredRows.map((row) => {
    const quality = airQuality(row.value);
    const kindLabel = row.kindKey === "forecast" ? t("forecast") : t("historical");
    const weather = row.weather;
    const temperature = weather?.temperature != null ? weather.temperature.toFixed(1) : "—";
    const humidity = weather?.humidity != null ? weather.humidity.toFixed(0) : "—";
    const wind = weather?.wind != null ? weather.wind.toFixed(1) : "—";
    const rain = weather?.rain != null ? weather.rain.toFixed(1) : "—";
    return `<tr>
      <td data-label="${t("district")}">${districtName(district)}</td>
      <td data-label="${t("date")}">${row.date}</td>
      <td data-label="${t("type")}"><span class="table-kind ${row.kindKey}">${kindLabel}</span></td>
      <td data-label="PM2.5">${row.value.toFixed(row.value % 1 ? 1 : 0)}</td>
      <td data-label="${t("temperature")}">${temperature}</td>
      <td data-label="${t("humidity")}">${humidity}</td>
      <td data-label="${t("wind")}">${wind}</td>
      <td data-label="${t("rain")}">${rain}</td>
      <td data-label="${t("airQuality")}"><span style="color:${quality.color}; font-weight:700">${quality.label}</span></td>
    </tr>`;
  }).join("");
}

function getVisibleTableRows() {
  return state.tableRows
    .filter((row) => state.tableMode === "combined" || row.kindKey === state.tableMode)
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
}

function renderLoading() {
  const district = districtDefinitions[state.district];
  $("#chart-location").textContent = t("loadingLocation", {
    district: districtName(district),
    province: provinceName(district.province)
  });
  $("#current-value").innerHTML = `— <span>µg/m³</span>`;
  $("#current-status").textContent = t("loadingData");
  $("#tomorrow-note").textContent = t("calculatedWithARIMA");
  $("#average-note").textContent = t("averageFromHistorical");
  $("#live-update-label").textContent = t("updating");
}

function renderError(error) {
  const district = districtDefinitions[state.district];
  state.loadError = error;
  $("#chart-location").textContent = t("unableToLoad", {
    district: districtName(district),
    province: provinceName(district.province)
  });
  $("#current-status").textContent = t("retrievalFailed");
  $("#current-status").style.color = "#be5e5e";
  $("#current-status").style.backgroundColor = "#be5e5e18";
  $("#latest-date").textContent = t("loadingError", { message: error.message });
  $("#live-update-label").textContent = t("retrievalFailed");
  $("#forecast-grid").innerHTML = `<article class="forecast-day"><div class="forecast-detail"><p class="forecast-date">${t("liveData")}</p><p class="forecast-status">${t("apiFailure")}</p></div></article>`;
}

function renderData(data) {
  const district = districtDefinitions[state.district];
  state.lastData = data;
  state.loadError = null;
  $("#chart-location").textContent = t("liveLocation", {
    district: districtName(district),
    province: provinceName(district.province)
  });
  const summaryValues = data.historical.length ? [...data.historical, data.current] : [data.current];
  renderSummary(summaryValues, data.predictions);
  renderForecast(summaryValues, data.predictions, data.predictionWeather);
  renderChart(data.historical.length ? data.historical.slice(-state.days) : [data.current], data.predictions);

  const historyStart = Math.max(0, data.historical.length - state.days);
  const shownHistorical = data.historical.slice(-state.days);
  state.tableRows = [
    ...shownHistorical.map((value, index) => ({
      dateKey: data.historicalDates[historyStart + index],
      date: formatDate(dateFromKey(data.historicalDates[historyStart + index]), { weekday: "short", day: "numeric", month: "short" }),
      value,
      weather: data.historicalWeather[historyStart + index] ?? null,
      kindKey: "history"
    })),
    ...data.predictions.map((value, index) => ({
      dateKey: data.predictionDates[index],
      date: formatDate(dateFromKey(data.predictionDates[index]), { weekday: "short", day: "numeric", month: "short" }),
      value,
      weather: data.predictionWeather[index] ?? null,
      kindKey: "forecast"
    }))
  ];
  renderDataTable();
  $("#live-update-label").textContent = t("updatedAt", {
    time: new Intl.DateTimeFormat(formatLocale(), { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(state.lastUpdate)
  });
}

async function update() {
  const district = districtDefinitions[state.district];
  state.lastData = null;
  state.loadError = null;
  renderLoading();
  try {
    const data = await fetchDistrictAirQuality(district);
    state.lastUpdate = new Date();
    renderData(data);
  } catch (error) {
    renderError(error);
  }
}

const districtSelect = $("#district-select");
const provinceSelect = $("#province-select");
const languageSelect = $("#language-select");

function populateDistricts(province, selectedDistrict = null) {
  const districts = Object.entries(districtDefinitions).filter(([, district]) => district.province === province);
  districtSelect.replaceChildren(...districts.map(([key, district]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = districtName(district);
    return option;
  }));
  state.district = districts.some(([key]) => key === selectedDistrict) ? selectedDistrict : districts[0][0];
  districtSelect.value = state.district;
}

function applyLanguage() {
  state.language = languageSelect.value;
  document.documentElement.lang = state.language;
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').content = t("pageDescription");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.content = t(element.dataset.i18nContent);
  });
  populateDistricts(state.province, state.district);
  $("#today-label").textContent = fullDate(new Date());

  if (state.lastData) {
    renderData(state.lastData);
  } else if (state.loadError) {
    renderError(state.loadError);
  } else {
    renderLoading();
  }
}

populateDistricts(state.province);

languageSelect.addEventListener("change", applyLanguage);

provinceSelect.addEventListener("change", (event) => {
  state.province = event.target.value;
  populateDistricts(state.province);
  update();
});

districtSelect.addEventListener("change", (event) => {
  state.district = event.target.value;
  update();
});

document.querySelectorAll(".location-controls select").forEach((select) => {
  select.closest(".select-control")?.addEventListener("click", (event) => {
    if (event.target !== select && typeof select.showPicker === "function") {
      select.showPicker();
    }
  });
});

document.querySelectorAll(".range-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.days = Number(button.dataset.days);
    document.querySelectorAll(".range-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    update();
  });
});

document.querySelectorAll(".table-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.tableMode = button.dataset.table;
    document.querySelectorAll(".table-tab").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderDataTable();
  });
});

$("#about-button").addEventListener("click", () => $("#about-dialog").showModal());
applyLanguage();
update();

window.matchMedia("(max-width: 600px)").addEventListener("change", () => {
  if (chartValues.length) renderChart(chartValues, chartPredictions);
});
