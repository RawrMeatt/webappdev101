const districtDefinitions = {
  mueang_phayao: { name: "อำเภอเมืองพะเยา", province: "พะเยา", latitude: 19.1664, longitude: 99.9019 },
  chun: { name: "อำเภอจุน", province: "พะเยา", latitude: 19.3328, longitude: 100.1318 },
  chiang_kham: { name: "อำเภอเชียงคำ", province: "พะเยา", latitude: 19.5638, longitude: 100.3009 },
  chiang_muan: { name: "อำเภอเชียงม่วน", province: "พะเยา", latitude: 18.9242, longitude: 100.2459 },
  dok_khamtai: { name: "อำเภอดอกคำใต้", province: "พะเยา", latitude: 19.1613, longitude: 99.9953 },
  pong: { name: "อำเภอปง", province: "พะเยา", latitude: 19.1494, longitude: 100.2776 },
  mae_chai: { name: "อำเภอแม่ใจ", province: "พะเยา", latitude: 19.3431, longitude: 99.8149 },
  phu_sang: { name: "อำเภอภูซาง", province: "พะเยา", latitude: 19.5635, longitude: 100.4498 },
  phu_kamyao: { name: "อำเภอภูกามยาว", province: "พะเยา", latitude: 19.1969, longitude: 99.9697 },
  mueang_chonburi: { name: "อำเภอเมืองชลบุรี", province: "ชลบุรี", latitude: 13.3622, longitude: 100.98345 },
  ban_bueng: { name: "อำเภอบ้านบึง", province: "ชลบุรี", latitude: 13.31191, longitude: 101.11271 },
  nong_yai: { name: "อำเภอหนองใหญ่", province: "ชลบุรี", latitude: 13.15415, longitude: 101.37206 },
  bang_lamung: { name: "อำเภอบางละมุง", province: "ชลบุรี", latitude: 13.04704, longitude: 100.92891 },
  phan_thong: { name: "อำเภอพานทอง", province: "ชลบุรี", latitude: 13.46997, longitude: 101.0931 },
  phanat_nikhom: { name: "อำเภอพนัสนิคม", province: "ชลบุรี", latitude: 13.44655, longitude: 101.18454 },
  si_racha: { name: "อำเภอศรีราชา", province: "ชลบุรี", latitude: 13.17283, longitude: 100.93159 },
  ko_sichang: { name: "อำเภอเกาะสีชัง", province: "ชลบุรี", latitude: 13.14991, longitude: 100.81061 },
  sattahip: { name: "อำเภอสัตหีบ", province: "ชลบุรี", latitude: 12.66629, longitude: 100.90179 },
  bo_thong: { name: "อำเภอบ่อทอง", province: "ชลบุรี", latitude: 13.27886, longitude: 101.44187 },
  ko_chan: { name: "อำเภอเกาะจันทร์", province: "ชลบุรี", latitude: 13.41595, longitude: 101.33489 }
};

const state = { province: "พะเยา", district: "mueang_phayao", days: 14, tableMode: "combined", tableRows: [], lastUpdate: null };
const $ = (selector) => document.querySelector(selector);
const chart = $("#trend-chart");
const tooltip = $("#chart-tooltip");
const yAxis = $("#chart-y-axis");
let chartValues = [];
let chartPredictions = [];

function dayDate(offset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date;
}

function formatDate(date, options = { day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat("th-TH", options).format(date);
}

function fullDate(date) {
  return new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "long", year: "numeric" }).format(date);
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
  const params = new URLSearchParams({
    latitude: String(district.latitude),
    longitude: String(district.longitude),
    hourly: "pm2_5",
    past_days: "29",
    forecast_days: "4",
    timezone: "Asia/Bangkok"
  });
  const response = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${params}`);
  if (!response.ok) throw new Error(`ไม่สามารถดึงข้อมูลจาก Open-Meteo (${response.status})`);
  const data = await response.json();

  const hourly = data.hourly?.time?.map((time, index) => ({
    time,
    value: data.hourly.pm2_5[index]
  })).filter((item) => Number.isFinite(item.value)) ?? [];
  if (!hourly.length) throw new Error("ไม่มีข้อมูล PM2.5 สำหรับพื้นที่นี้");

  const currentTime = thailandHourKey().slice(0, 13);
  const currentItems = hourly.filter((item) => item.time.slice(0, 13) <= currentTime);
  const current = currentItems.at(-1)?.value;
  if (!Number.isFinite(current)) throw new Error("ยังไม่มีค่าฝุ่นปัจจุบัน");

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

  const forecastDaily = new Map();
  hourly.forEach((item) => {
    const dateKey = item.time.slice(0, 10);
    if (dateKey <= todayKey) return;
    if (!forecastDaily.has(dateKey)) forecastDaily.set(dateKey, []);
    forecastDaily.get(dateKey).push(item.value);
  });
  const forecastEntries = [...forecastDaily.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(0, 3);
  const predictions = forecastEntries.map(([, values]) =>
    Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
  );

  return {
    historical,
    historicalDates: historicalEntries.map(([date]) => date),
    predictions,
    predictionDates: forecastEntries.map(([date]) => date),
    current,
    source: "Open-Meteo Air Quality"
  };
}

function dateFromKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function forecast(values) {
  const recent = values.slice(-7);
  const meanX = (recent.length - 1) / 2;
  const meanY = recent.reduce((sum, value) => sum + value, 0) / recent.length;
  const numerator = recent.reduce((sum, value, index) => sum + (index - meanX) * (value - meanY), 0);
  const denominator = recent.reduce((sum, _, index) => sum + (index - meanX) ** 2, 0);
  const slope = denominator ? numerator / denominator : 0;
  return [1, 2, 3].map((step) => Math.round(Math.max(5, Math.min(120, values.at(-1) + slope * step))));
}

function airQuality(value) {
  if (value <= 15) return { label: "คุณภาพอากาศดี", color: "#4b8c63", className: "good" };
  if (value <= 25) return { label: "ปานกลาง", color: "#8a9e3c", className: "fair" };
  if (value <= 37.5) return { label: "เริ่มมีผลกระทบ", color: "#bd8738", className: "moderate" };
  if (value <= 75) return { label: "มีผลกระทบต่อสุขภาพ", color: "#c87045", className: "poor" };
  return { label: "มีผลกระทบต่อสุขภาพมาก", color: "#be5e5e", className: "bad" };
}

function renderSummary(values, predicted) {
  const current = values.at(-1);
  const average = values.slice(-7).reduce((sum, value) => sum + value, 0) / 7;
  const quality = airQuality(current);
  $("#current-value").innerHTML = `${current} <span>µg/m³</span>`;
  $("#current-status").textContent = quality.label;
  $("#current-status").style.color = quality.color;
  $("#current-status").style.backgroundColor = `${quality.color}18`;
  $("#latest-date").textContent = `ข้อมูลจริง · ${formatDate(dayDate(0))}`;
  $("#tomorrow-value").textContent = predicted[0];
  $("#tomorrow-note").textContent = `${airQuality(predicted[0]).label} · เทียบกับข้อมูลล่าสุด`;
  $("#average-value").textContent = average.toFixed(1);
  $("#average-note").textContent = "คำนวณจาก 7 วันล่าสุด";
  $("#scale-marker").style.left = `${Math.max(3, Math.min(97, current / 80 * 100))}%`;
}

function renderForecast(values, predictions = forecast(values)) {
  const labels = ["พรุ่งนี้", "อีก 2 วัน", "อีก 3 วัน"];
  const cards = predictions.map((value, index) => {
    const quality = airQuality(value);
    const previous = index === 0 ? values.at(-1) : predictions[index - 1];
    const difference = value - previous;
    const roundedDifference = Math.round(Math.abs(difference) * 10) / 10;
    const trend = difference > 0 ? `↑ เพิ่ม ${roundedDifference}` : difference < 0 ? `↓ ลด ${roundedDifference}` : "→ ใกล้เคียงเดิม";
    const date = formatDate(dayDate(index + 1), { weekday: "short", day: "numeric", month: "short" });
    return `<article class="forecast-day">
      <div class="forecast-weather" aria-hidden="true">${sunIcon()}</div>
      <div class="forecast-detail"><p class="forecast-date">${labels[index]} · ${date}</p><p class="forecast-concentration">${value}<small> µg/m³</small></p><p class="forecast-status" style="color:${quality.color}">${quality.label}</p></div>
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
  const points = historyPoints.map((point) => `<circle class="chart-point" cx="${point.x}" cy="${point.y}" r="4.2" tabindex="0" data-value="${point.value}" data-offset="${point.offset}" data-forecast="false"><title>${formatDate(dayDate(point.offset))}: ${point.value} µg/m³ · ข้อมูลจริงย้อนหลัง</title></circle>`).join("");
  const projectedPoints = forecastPoints.map((point) => `<circle class="chart-forecast-point" cx="${point.x}" cy="${point.y}" r="4.8" tabindex="0" data-value="${point.value}" data-offset="${point.offset}" data-forecast="true"><title>${formatDate(dayDate(point.offset))}: ${point.value} µg/m³ · คาดการณ์</title></circle>`).join("");
  chart.innerHTML = `<title>แนวโน้ม PM2.5 ${districtDefinitions[state.district].name}</title>
    <defs><linearGradient id="history-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6eaa8e" stop-opacity=".18"/><stop offset="100%" stop-color="#6eaa8e" stop-opacity=".015"/></linearGradient><linearGradient id="forecast-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dfa55f" stop-opacity=".16"/><stop offset="100%" stop-color="#dfa55f" stop-opacity=".01"/></linearGradient></defs>
    ${grid}<path class="chart-history-area" d="${historyArea}"/><path class="chart-forecast-area" d="${forecastArea}"/>
    <line class="chart-divider" x1="${dividerX}" y1="${plot.top}" x2="${dividerX}" y2="${plot.bottom}"/><text class="chart-divider-label" x="${dividerX + 6}" y="${plot.top + 10}">คาดการณ์</text>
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
  const kind = point.dataset.forecast === "true" ? "คาดการณ์" : "ข้อมูลจริงย้อนหลัง";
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

  $("#table-source").textContent = `${district.name}, จังหวัด${district.province} · Open-Meteo`;
  if (!filteredRows.length) {
    body.innerHTML = `<tr><td colspan="5" class="table-error">ไม่มีข้อมูลในหมวดนี้</td></tr>`;
    return;
  }

  body.innerHTML = filteredRows.map((row) => {
    const quality = airQuality(row.value);
    const kindLabel = row.kindKey === "forecast" ? "พยากรณ์" : "ย้อนหลัง";
    return `<tr>
      <td data-label="พื้นที่">${district.name}</td>
      <td data-label="วันที่">${row.date}</td>
      <td data-label="ประเภท"><span class="table-kind ${row.kindKey}">${kindLabel}</span></td>
      <td data-label="PM2.5">${row.value.toFixed(row.value % 1 ? 1 : 0)}</td>
      <td data-label="คุณภาพอากาศ"><span style="color:${quality.color}; font-weight:700">${quality.label}</span></td>
    </tr>`;
  }).join("");
}

function getVisibleTableRows() {
  return state.tableRows
    .filter((row) => state.tableMode === "combined" || row.kindKey === state.tableMode)
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
}

async function update() {
  const district = districtDefinitions[state.district];
  $("#chart-location").textContent = `${district.name}, จังหวัด${district.province} · กำลังดึงข้อมูลจริง`;
  $("#current-value").innerHTML = `— <span>µg/m³</span>`;
  $("#current-status").textContent = "กำลังดึงข้อมูล";

  try {
    const data = await fetchDistrictAirQuality(district);
    $("#chart-location").textContent = `${district.name}, จังหวัด${district.province} · ข้อมูลจริงจาก ${data.source}`;
    renderSummary(data.historical.length ? [...data.historical, data.current] : [data.current], data.predictions);
    renderForecast(data.historical.length ? [...data.historical, data.current] : [data.current], data.predictions);
    renderChart(data.historical.length ? data.historical.slice(-state.days) : [data.current], data.predictions);

    const historyStart = Math.max(0, data.historical.length - state.days);
    const shownHistorical = data.historical.slice(-state.days);
    state.tableRows = [
      ...shownHistorical.map((value, index) => ({
        dateKey: data.historicalDates[historyStart + index],
        date: formatDate(dateFromKey(data.historicalDates[historyStart + index]), { weekday: "short", day: "numeric", month: "short" }),
        value,
        kindKey: "history"
      })),
      ...data.predictions.map((value, index) => ({
        dateKey: data.predictionDates[index],
        date: formatDate(dateFromKey(data.predictionDates[index]), { weekday: "short", day: "numeric", month: "short" }),
        value,
        kindKey: "forecast"
      }))
    ];
    renderDataTable();
    state.lastUpdate = new Date();
    $("#live-update-label").textContent = `อัปเดต ${new Intl.DateTimeFormat("th-TH", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(state.lastUpdate)} น.`;
  } catch (error) {
    $("#chart-location").textContent = `${district.name}, จังหวัด${district.province} · ไม่สามารถดึงข้อมูล`;
    $("#current-status").textContent = "ดึงข้อมูลไม่สำเร็จ";
    $("#current-status").style.color = "#be5e5e";
    $("#current-status").style.backgroundColor = "#be5e5e18";
    $("#latest-date").textContent = error.message;
    $("#forecast-grid").innerHTML = `<article class="forecast-day"><div class="forecast-detail"><p class="forecast-date">ข้อมูลจริง</p><p class="forecast-status">ไม่สามารถเชื่อมต่อ API ได้</p></div></article>`;
  }
}

const districtSelect = $("#district-select");
const provinceSelect = $("#province-select");

function populateDistricts(province) {
  const districts = Object.entries(districtDefinitions).filter(([, district]) => district.province === province);
  districtSelect.replaceChildren(...districts.map(([key, district]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = district.name;
    return option;
  }));
  state.district = districts[0][0];
}

populateDistricts(state.province);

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
$("#today-label").textContent = fullDate(new Date());
update();

window.matchMedia("(max-width: 600px)").addEventListener("change", () => {
  if (chartValues.length) renderChart(chartValues, chartPredictions);
});

const refreshInterval = 30 * 60 * 1000;
setInterval(() => update(), refreshInterval);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && (!state.lastUpdate || Date.now() - state.lastUpdate.getTime() >= refreshInterval)) {
    update();
  }
});
