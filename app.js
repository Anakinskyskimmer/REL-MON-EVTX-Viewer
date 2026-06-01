const state = {
  customerName: "",
  sehFile: null,
  srhFile: null,
  reports: []
};

const EXPORT_CSS = `
:root {
  --bg: #050506;
  --panel: #101114;
  --panel-strong: #17191f;
  --panel-soft: #20232b;
  --ink: #f5f7fb;
  --muted: #a8afbd;
  --line: #30333d;
  --primary: #e11931;
  --primary-dark: #a90f22;
  --critical: #ff3048;
  --error: #ff5b3d;
  --warning: #ffc247;
  --info: #47d990;
  --shadow: 0 18px 44px rgba(0, 0, 0, 0.42);
}
* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(225, 25, 49, 0.16), transparent 32rem),
    linear-gradient(135deg, #050506 0%, #111116 55%, #050506 100%);
  color: var(--ink);
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
}
button,
input { font: inherit; }
.app-shell { min-height: 100vh; padding: 24px; }
.report-area {
  max-width: 1500px;
  margin: 0 auto;
  min-height: calc(100vh - 48px);
  overflow: auto;
  background: var(--panel);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  border-radius: 8px;
}
.report-preview {
  min-height: 100%;
  background: var(--panel);
  display: grid;
  gap: 18px;
  padding: 18px;
  align-content: start;
}
.report-card {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #0b0c0f;
  overflow: hidden;
}
.report-card-toolbar {
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line);
  background: #111318;
  color: var(--muted);
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
}
.secondary-button,
.filter-bar button {
  display: inline-grid;
  place-items: center;
  min-height: 42px;
  padding: 0 12px;
  border-radius: 6px;
  background: var(--panel-soft);
  color: var(--ink);
  border: 1px solid var(--line);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}
.small-button {
  flex: 0 0 auto;
  min-height: 32px;
  padding: 0 10px;
  font-size: 12px;
}
.filter-bar button.is-active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}
.report-header {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: center;
  padding: 24px 28px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(135deg, #050506 0%, #1b1d23 64%, #3a0911 100%);
  color: #fff;
}
.report-header h2,
.report-header p,
h3 { margin: 0; }
.report-header p {
  color: var(--muted);
  font-size: 13px;
  margin-top: 5px;
}
.summary-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(110px, 1fr));
  gap: 12px;
  padding: 18px 20px;
  background: var(--panel-strong);
  border-bottom: 1px solid var(--line);
}
.summary-grid.relmon-summary {
  grid-template-columns: repeat(4, minmax(120px, 1fr));
}
.stat {
  background: #0b0c0f;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 14px;
}
.stat strong {
  display: block;
  font-size: 27px;
  line-height: 1;
  overflow-wrap: anywhere;
}
.stat span {
  display: block;
  color: var(--muted);
  font-size: 12px;
  font-weight: 800;
  margin-top: 8px;
  text-transform: uppercase;
}
.stat.critical strong { color: var(--critical); }
.stat.error strong { color: var(--error); }
.stat.warning strong { color: var(--warning); }
.stat.info strong { color: var(--info); }
.detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 18px;
  padding: 20px;
}
.detail-panel,
.chart-panel,
.events-section {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #0b0c0f;
}
.detail-panel,
.chart-panel { padding: 16px; }
.events-section {
  margin: 0 20px 20px;
  padding: 16px;
}
.detail-panel h3,
.chart-panel h3,
.events-section h3 {
  font-size: 15px;
  margin-bottom: 12px;
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.info-item {
  background: var(--panel-strong);
  border-radius: 6px;
  padding: 10px;
}
.info-item span {
  display: block;
  color: var(--muted);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}
.info-item strong {
  display: block;
  font-size: 13px;
  margin-top: 3px;
  overflow-wrap: anywhere;
}
.bar-row {
  display: grid;
  grid-template-columns: minmax(100px, 180px) minmax(90px, 1fr) 42px;
  gap: 10px;
  align-items: center;
  margin-bottom: 9px;
}
.bar-label {
  color: var(--muted);
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bar-track {
  height: 10px;
  background: #2a2d36;
  border-radius: 4px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: var(--primary);
}
.bar-count {
  color: var(--muted);
  font-size: 12px;
  text-align: right;
}
.chart-panel { margin: 20px; }
.relmon-chart {
  width: 100%;
  height: 260px;
  display: block;
}
.chart-axis {
  stroke: #30333d;
  stroke-width: 1;
}
.chart-line {
  fill: none;
  stroke: var(--primary);
  stroke-width: 3;
}
.chart-fill { fill: rgba(225, 25, 49, 0.14); }
.filter-bar {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.filter-bar input {
  flex: 1 1 240px;
  min-height: 42px;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 0 12px;
  color: var(--ink);
  background: #08090b;
}
.row-count {
  margin-left: auto;
  color: var(--muted);
  font-size: 12px;
}
.table-wrap {
  max-height: 620px;
  overflow: auto;
  border: 1px solid var(--line);
  border-radius: 8px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  font-size: 13px;
  background: #0b0c0f;
}
th {
  position: sticky;
  top: 0;
  background: #1b1d23;
  color: var(--muted);
  font-size: 11px;
  text-transform: uppercase;
  z-index: 1;
}
.level-badge {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  white-space: nowrap;
}
.level-critical { color: var(--critical); background: rgba(255, 48, 72, 0.14); }
.level-error { color: var(--error); background: rgba(255, 91, 61, 0.14); }
.level-warning { color: var(--warning); background: rgba(255, 194, 71, 0.14); }
.level-info { color: var(--info); background: rgba(71, 217, 144, 0.14); }
.time-cell { white-space: nowrap; color: var(--muted); }
.provider-cell { max-width: 240px; overflow-wrap: anywhere; font-weight: 700; }
.message-cell { min-width: 320px; max-width: 620px; overflow-wrap: anywhere; }
.message-toggle {
  display: block;
  width: fit-content;
  margin-top: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--primary);
  cursor: pointer;
  font-size: 12px;
  font-weight: 800;
}
.tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.tab-panel[hidden] { display: none; }
@media (max-width: 980px) {
  .app-shell { padding: 12px; }
  .summary-grid,
  .summary-grid.relmon-summary,
  .detail-grid { grid-template-columns: 1fr; }
}
@media (max-width: 620px) {
  .report-header,
  .summary-grid,
  .detail-grid,
  .events-section {
    padding-left: 14px;
    padding-right: 14px;
  }
  .info-grid { grid-template-columns: 1fr; }
}
`;

const els = {
  customer: document.querySelector("#customer-name"),
  sehFile: document.querySelector("#seh-file"),
  srhFile: document.querySelector("#srh-file"),
  sehDropZone: document.querySelector("#seh-drop-zone"),
  srhDropZone: document.querySelector("#srh-drop-zone"),
  buildSeh: document.querySelector("#build-seh"),
  buildSrh: document.querySelector("#build-srh"),
  download: document.querySelector("#download-report"),
  clear: document.querySelector("#clear-report"),
  status: document.querySelector("#status"),
  empty: document.querySelector("#empty-state"),
  preview: document.querySelector("#report-preview")
};

setupFileInput(els.sehFile, els.sehDropZone, (file) => {
  state.sehFile = file;
  els.buildSeh.disabled = !file;
  els.clear.disabled = false;
  warnForName(file, "SEH.xml", "SEH EVTX XML selected.");
});

setupFileInput(els.srhFile, els.srhDropZone, (file) => {
  state.srhFile = file;
  els.buildSrh.disabled = !file;
  els.clear.disabled = false;
  warnForName(file, "SRH.xml", "SRH Reliability Monitor XML selected.");
});

els.buildSeh.addEventListener("click", async () => {
  if (!state.sehFile) return;
  try {
    setStatus("Reading SEH.xml...");
    const xmlText = await readFileText(state.sehFile);
    const customerName = currentCustomer();
    const report = buildEventLogReport(xmlText, customerName, state.sehFile.name);
    addReport(report);
    setStatus(`EVTX report added: ${report.events.length} events found.`);
  } catch (error) {
    setStatus(error.message, true);
  }
});

els.buildSrh.addEventListener("click", async () => {
  if (!state.srhFile) return;
  try {
    setStatus("Reading SRH.xml...");
    const xmlText = await readFileText(state.srhFile);
    const customerName = currentCustomer();
    const report = buildReliabilityReport(xmlText, customerName, state.srhFile.name);
    addReport(report);
    setStatus(`Reliability report added: ${report.racEvents.length + report.werEvents.length} events found.`);
  } catch (error) {
    setStatus(error.message, true);
  }
});

els.download.addEventListener("click", () => {
  if (!state.reports.length) return;
  const html = buildStandaloneHtml(state.reports);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Aftershock_Diagnostics_Reports.html";
  anchor.click();
  URL.revokeObjectURL(url);
});

els.clear.addEventListener("click", () => {
  state.sehFile = null;
  state.srhFile = null;
  state.reports = [];
  els.sehFile.value = "";
  els.srhFile.value = "";
  els.buildSeh.disabled = true;
  els.buildSrh.disabled = true;
  els.download.disabled = true;
  els.clear.disabled = true;
  els.preview.hidden = true;
  els.preview.innerHTML = "";
  els.empty.hidden = false;
  setStatus("Waiting for SEH.xml or SRH.xml.");
});

function setupFileInput(input, dropZone, onFile) {
  input.addEventListener("change", () => {
    const file = input.files[0] || null;
    if (file) onFile(file);
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.add("is-dragging");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, () => {
      dropZone.classList.remove("is-dragging");
    });
  });

  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0] || null;
    if (file) onFile(file);
  });
}

function warnForName(file, expectedName, successMessage) {
  if (!file.name.toLowerCase().endsWith(".xml")) {
    setStatus("Please choose an XML file.", true);
    return;
  }

  if (file.name.toLowerCase() !== expectedName.toLowerCase()) {
    setStatus(`Selected ${file.name}. Expected name is ${expectedName}, but I can still parse it.`, false);
    return;
  }

  setStatus(successMessage);
}

function currentCustomer() {
  return els.customer.value.trim() || "Unknown Customer";
}

function setStatus(message, isError = false) {
  els.status.textContent = message;
  els.status.classList.toggle("is-error", isError);
}

function readFileText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsText(file);
  });
}

function buildEventLogReport(xmlText, customerName, sourceFile) {
  const xml = parseXml(xmlText, "The SEH XML could not be parsed.");
  const eventNodes = Array.from(xml.getElementsByTagNameNS("*", "Event"));

  if (!eventNodes.length) {
    throw new Error("No Windows Event entries were found in the SEH XML.");
  }

  const events = eventNodes.map(parseEventLogEvent).sort((a, b) => b.sortTime - a.sortTime);
  const counts = {
    total: events.length,
    critical: events.filter((event) => event.level === "1").length,
    error: events.filter((event) => event.level === "2").length,
    warning: events.filter((event) => event.level === "3").length,
    info: events.filter((event) => event.level === "4").length
  };

  const topProviders = Object.entries(
    events.reduce((acc, event) => {
      const name = event.provider || "Unknown";
      acc[name] = (acc[name] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  return {
    type: "evtx",
    title: `Windows Event Log - ${customerName}`,
    customerName,
    sourceFile,
    generatedDate: new Date(),
    computer: events[0]?.computer || "Unknown",
    newestTime: events[0]?.timeDisplay || "Unknown",
    oldestTime: events[events.length - 1]?.timeDisplay || "Unknown",
    events,
    counts,
    topProviders
  };
}

function parseEventLogEvent(eventNode) {
  const system = child(eventNode, "System");
  const rendering = child(eventNode, "RenderingInfo");
  const provider = child(system, "Provider");
  const timeCreated = child(system, "TimeCreated");
  const level = text(child(system, "Level"));
  const timeRaw = timeCreated?.getAttribute("SystemTime") || "";
  const date = timeRaw ? new Date(timeRaw) : null;

  return {
    level,
    levelName: text(child(rendering, "Level")) || levelName(level),
    provider: provider?.getAttribute("Name") || "",
    timeRaw,
    timeDisplay: formatDate(date) || timeRaw,
    sortTime: Number.isNaN(date?.getTime()) ? 0 : date.getTime(),
    eventId: text(child(system, "EventID")),
    computer: text(child(system, "Computer")),
    message: text(child(rendering, "Message"))
  };
}

function buildReliabilityReport(xmlText, customerName, sourceFile) {
  const xml = parseXml(xmlText, "The SRH Reliability Monitor XML could not be parsed.");
  const root = xml.querySelector("RelMonReport") || xml.documentElement;
  const graphPoints = Array.from(root.getElementsByTagName("GraphDataPoint"))
    .map(parseGraphPoint)
    .filter((point) => Number.isFinite(point.value))
    .sort((a, b) => a.sortTime - b.sortTime);

  const racEvents = parseReliabilityEvents(root, "RacEvents", false);
  const werEvents = parseReliabilityEvents(root, "WerEvents", true);

  if (!graphPoints.length && !racEvents.length && !werEvents.length) {
    throw new Error("No Reliability Monitor data was found in the SRH XML.");
  }

  const values = graphPoints.map((point) => point.value);
  const reportTime = text(root.getElementsByTagName("TimeGenerated")[0]) || root.getAttribute("TimeGenerated") || "";

  return {
    type: "relmon",
    title: `Windows Reliability Report - ${customerName}`,
    customerName,
    sourceFile,
    generatedDate: reportTime ? new Date(reportTime) : new Date(),
    graphPoints,
    racEvents,
    werEvents,
    counts: {
      latestScore: values.length ? values[values.length - 1] : "Unknown",
      maxScore: values.length ? Math.max(...values) : "Unknown",
      minScore: values.length ? Math.min(...values) : "Unknown",
      avgScore: values.length ? round(values.reduce((sum, value) => sum + value, 0) / values.length, 2) : "Unknown",
      racCritical: racEvents.filter((event) => event.impact === "Critical").length,
      racWarning: racEvents.filter((event) => event.impact === "Warning").length,
      racInfo: racEvents.filter((event) => event.impact === "Information").length,
      werCritical: werEvents.length
    }
  };
}

function parseGraphPoint(node) {
  const timeRaw = childTextOrAttr(node, "Time");
  const date = timeRaw ? new Date(timeRaw) : null;
  return {
    timeRaw,
    label: formatShortDate(date) || timeRaw,
    value: Number(childTextOrAttr(node, "Value")),
    sortTime: Number.isNaN(date?.getTime()) ? 0 : date.getTime()
  };
}

function parseReliabilityEvents(root, parentName, hasState) {
  const parent = root.getElementsByTagName(parentName)[0];
  if (!parent) return [];

  return Array.from(parent.getElementsByTagName("Event")).map((event) => ({
    impact: childTextOrAttr(event, "Impact") || "Information",
    source: childTextOrAttr(event, "Source"),
    problem: childTextOrAttr(event, "Problem"),
    state: hasState ? childTextOrAttr(event, "State") : ""
  }));
}

function parseXml(xmlText, errorMessage) {
  const parser = new DOMParser();
  const xml = parser.parseFromString(stripBom(xmlText), "application/xml");
  if (xml.querySelector("parsererror")) {
    throw new Error(errorMessage);
  }
  return xml;
}

function addReport(report) {
  state.reports.push({
    ...report,
    id: `report-${Date.now()}-${Math.random().toString(16).slice(2)}`
  });
  renderReports();
}

function renderReports() {
  els.empty.hidden = true;
  els.preview.hidden = false;
  els.preview.innerHTML = state.reports.map(reportCardMarkup).join("");
  els.download.disabled = false;
  els.clear.disabled = false;

  state.reports.forEach((report) => {
    const card = els.preview.querySelector(`[data-report-id="${report.id}"]`);
    if (!card) return;

    if (report.type === "evtx") {
      wireEventLogControls(card, report.events);
    } else {
      wireReliabilityControls(card, report);
    }

    const downloadButton = card.querySelector("[data-download-report]");
    downloadButton.addEventListener("click", () => downloadSingleReport(report));
  });
}

function reportCardMarkup(report) {
  const title = report.type === "evtx" ? "SEH Event Log" : "SRH Reliability Monitor";
  const markup = report.type === "evtx" ? eventLogMarkup(report) : reliabilityMarkup(report);
  return `
    <section class="report-card" data-report-id="${escapeHtml(report.id)}">
      <div class="report-card-toolbar">
        <span>${escapeHtml(title)}</span>
        <button class="secondary-button small-button" type="button" data-download-report>Download this report</button>
      </div>
      ${markup}
    </section>
  `;
}

function downloadSingleReport(report) {
  const html = buildStandaloneHtml([report]);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = report.type === "evtx" ? "SEH_EventLog_Report.html" : "SRH_Reliability_Report.html";
  anchor.click();
  URL.revokeObjectURL(url);
}

function eventLogMarkup(report) {
  return `
    <header class="report-header">
      <div>
        <h2>${escapeHtml(report.title)}</h2>
        <p>Generated: ${escapeHtml(formatGeneratedDate(report.generatedDate))}</p>
      </div>
      <p>Parsed from ${escapeHtml(report.sourceFile)}</p>
    </header>

    <section class="summary-grid" aria-label="Event summary">
      ${statMarkup("Total Events", report.counts.total)}
      ${statMarkup("Critical", report.counts.critical, "critical")}
      ${statMarkup("Errors", report.counts.error, "error")}
      ${statMarkup("Warnings", report.counts.warning, "warning")}
      ${statMarkup("Informational", report.counts.info, "info")}
    </section>

    <section class="detail-grid">
      <div class="detail-panel">
        <h3>System Information</h3>
        <div class="info-grid">
          ${infoItem("Computer", report.computer)}
          ${infoItem("Customer", report.customerName)}
          ${infoItem("Newest Event", report.newestTime)}
          ${infoItem("Oldest Event", report.oldestTime)}
        </div>
      </div>
      <div class="detail-panel">
        <h3>Top Event Sources</h3>
        ${providerMarkup(report.topProviders)}
      </div>
    </section>

    <section class="events-section">
      <h3>Event Log</h3>
      <div class="filter-bar">
        <input class="event-search" type="search" placeholder="Search provider, event ID, or message..." aria-label="Search events">
        ${filterButton("all", `All (${report.counts.total})`, true)}
        ${filterButton("1", `Critical (${report.counts.critical})`)}
        ${filterButton("2", `Error (${report.counts.error})`)}
        ${filterButton("3", `Warning (${report.counts.warning})`)}
        ${filterButton("4", `Info (${report.counts.info})`)}
        <span class="row-count">${report.events.length} shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Level</th>
              <th>Date/Time</th>
              <th>Source</th>
              <th>Event ID</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>${report.events.map(eventRowMarkup).join("")}</tbody>
        </table>
      </div>
    </section>
  `;
}

function reliabilityMarkup(report) {
  return `
    <header class="report-header">
      <div>
        <h2>${escapeHtml(report.title)}</h2>
        <p>Generated: ${escapeHtml(formatGeneratedDate(report.generatedDate))}</p>
      </div>
      <p>Parsed from ${escapeHtml(report.sourceFile)}</p>
    </header>

    <section class="summary-grid relmon-summary" aria-label="Reliability summary">
      ${statMarkup("Latest Score", report.counts.latestScore)}
      ${statMarkup("Lowest Score", report.counts.minScore, "critical")}
      ${statMarkup("Average Score", report.counts.avgScore)}
      ${statMarkup("Crash Reports", report.counts.werCritical, "critical")}
    </section>

    <section class="detail-grid">
      <div class="detail-panel">
        <h3>Reliability Counts</h3>
        <div class="info-grid">
          ${infoItem("Critical Events", report.counts.racCritical)}
          ${infoItem("Warnings", report.counts.racWarning)}
          ${infoItem("Info Events", report.counts.racInfo)}
          ${infoItem("Graph Points", report.graphPoints.length)}
        </div>
      </div>
      <div class="detail-panel">
        <h3>Report Details</h3>
        <div class="info-grid">
          ${infoItem("Customer", report.customerName)}
          ${infoItem("Source", report.sourceFile)}
          ${infoItem("Peak Score", report.counts.maxScore)}
          ${infoItem("Generated", formatGeneratedDate(report.generatedDate))}
        </div>
      </div>
    </section>

    <section class="chart-panel">
      <h3>Reliability Score Over Time</h3>
      ${reliabilityChartMarkup(report.graphPoints)}
    </section>

    <section class="events-section">
      <h3>Event Log</h3>
      <div class="tabs">
        <button class="secondary-button tab-button is-active" type="button" data-tab="rac">System Events (${report.racEvents.length})</button>
        <button class="secondary-button tab-button" type="button" data-tab="wer">Crash Reports (${report.werEvents.length})</button>
      </div>

      <div class="tab-panel" data-panel="rac">
        <div class="filter-bar">
          <input class="relmon-search" type="search" placeholder="Search source or problem..." data-search="rac">
          <button class="is-active" type="button" data-impact="all">All</button>
          <button type="button" data-impact="Critical">Critical</button>
          <button type="button" data-impact="Warning">Warning</button>
          <button type="button" data-impact="Information">Info</button>
          <span class="row-count">${report.racEvents.length} shown</span>
        </div>
        ${reliabilityTable(report.racEvents, false)}
      </div>

      <div class="tab-panel" data-panel="wer" hidden>
        <div class="filter-bar">
          <input class="relmon-search" type="search" placeholder="Search source, problem, or state..." data-search="wer">
          <span class="row-count">${report.werEvents.length} shown</span>
        </div>
        ${reliabilityTable(report.werEvents, true)}
      </div>
    </section>
  `;
}

function statMarkup(label, value, modifier = "") {
  return `<div class="stat ${modifier}"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`;
}

function infoItem(label, value) {
  return `<div class="info-item"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function providerMarkup(providers) {
  if (!providers.length) return `<p class="muted">No providers found.</p>`;
  const maxCount = Math.max(...providers.map((provider) => provider.count), 1);
  return providers.map((provider) => {
    const pct = Math.round((provider.count / maxCount) * 100);
    return `
      <div class="bar-row">
        <div class="bar-label" title="${escapeHtml(provider.name)}">${escapeHtml(provider.name)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <div class="bar-count">${provider.count}</div>
      </div>
    `;
  }).join("");
}

function filterButton(level, label, active = false) {
  return `<button type="button" class="${active ? "is-active" : ""}" data-level="${level}">${escapeHtml(label)}</button>`;
}

function eventRowMarkup(event) {
  const className = levelClass(event.level);
  const isLong = event.message.length > 140;
  const shortMessage = isLong ? `${event.message.slice(0, 140)}...` : event.message;
  return `
    <tr data-level="${escapeHtml(event.level)}">
      <td><span class="level-badge level-${className}">${escapeHtml(event.levelName)}</span></td>
      <td class="time-cell">${escapeHtml(event.timeDisplay)}</td>
      <td class="provider-cell">${escapeHtml(event.provider)}</td>
      <td>${escapeHtml(event.eventId)}</td>
      <td class="message-cell">
        <span class="message-short">${escapeHtml(shortMessage)}</span>
        <span class="message-full" hidden>${escapeHtml(event.message)}</span>
        ${isLong ? `<button type="button" class="message-toggle">Show more</button>` : ""}
      </td>
    </tr>
  `;
}

function reliabilityTable(events, hasState) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Impact</th>
            <th>Source</th>
            <th>Problem</th>
            ${hasState ? "<th>State</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${events.map((event) => `
            <tr data-impact="${escapeHtml(event.impact)}">
              <td>${impactBadge(event.impact)}</td>
              <td class="provider-cell">${escapeHtml(event.source)}</td>
              <td class="message-cell">${escapeHtml(event.problem)}</td>
              ${hasState ? `<td>${escapeHtml(event.state)}</td>` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function impactBadge(impact) {
  const className = impact === "Critical" ? "critical" : impact === "Warning" ? "warning" : "info";
  return `<span class="level-badge level-${className}">${escapeHtml(impact || "Information")}</span>`;
}

function reliabilityChartMarkup(points) {
  if (!points.length) return `<p class="muted">No graph data found.</p>`;
  const width = 900;
  const height = 260;
  const pad = 28;
  const chartWidth = width - pad * 2;
  const chartHeight = height - pad * 2;
  const coords = points.map((point, index) => {
    const x = pad + (points.length === 1 ? 0 : (index / (points.length - 1)) * chartWidth);
    const y = pad + chartHeight - (Math.max(0, Math.min(10, point.value)) / 10) * chartHeight;
    return { x: round(x, 2), y: round(y, 2), label: point.label, value: point.value };
  });
  const line = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const fill = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`;

  return `
    <svg class="relmon-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Reliability score over time">
      <line class="chart-axis" x1="${pad}" y1="${pad}" x2="${pad}" y2="${height - pad}"></line>
      <line class="chart-axis" x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}"></line>
      <polyline class="chart-fill" points="${fill}"></polyline>
      <polyline class="chart-line" points="${line}"></polyline>
      ${coords.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="3" fill="#e11931"><title>${escapeHtml(point.label)}: ${escapeHtml(point.value)}</title></circle>`).join("")}
    </svg>
  `;
}

function wireEventLogControls(root, events) {
  const search = root.querySelector(".event-search");
  const buttons = Array.from(root.querySelectorAll("[data-level]"));
  const rows = Array.from(root.querySelectorAll("tbody tr"));
  const rowCount = root.querySelector(".row-count");
  let currentLevel = "all";

  const applyFilters = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach((row, index) => {
      const event = events[index];
      const matchesLevel = currentLevel === "all" || event.level === currentLevel;
      const matchesQuery = !query || `${event.provider} ${event.message} ${event.eventId}`.toLowerCase().includes(query);
      const show = matchesLevel && matchesQuery;
      row.hidden = !show;
      if (show) visible += 1;
    });

    rowCount.textContent = `${visible} shown`;
  };

  search.addEventListener("input", applyFilters);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      currentLevel = button.dataset.level;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      applyFilters();
    });
  });

  root.querySelectorAll(".message-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const cell = button.closest(".message-cell");
      const short = cell.querySelector(".message-short");
      const full = cell.querySelector(".message-full");
      const expanding = full.hidden;
      full.hidden = !expanding;
      short.hidden = expanding;
      button.textContent = expanding ? "Show less" : "Show more";
    });
  });
}

function wireReliabilityControls(root, report) {
  const tabButtons = Array.from(root.querySelectorAll(".tab-button"));
  const panels = Array.from(root.querySelectorAll(".tab-panel"));
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== button.dataset.tab;
      });
    });
  });

  const racPanel = root.querySelector('[data-panel="rac"]');
  wireReliabilityFilter(racPanel, report.racEvents, true);

  const werPanel = root.querySelector('[data-panel="wer"]');
  wireReliabilityFilter(werPanel, report.werEvents, false);
}

function wireReliabilityFilter(panel, events, hasImpactFilters) {
  const search = panel.querySelector(".relmon-search");
  const rows = Array.from(panel.querySelectorAll("tbody tr"));
  const rowCount = panel.querySelector(".row-count");
  const buttons = hasImpactFilters ? Array.from(panel.querySelectorAll("[data-impact]")) : [];
  let impact = "all";

  const apply = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    rows.forEach((row, index) => {
      const event = events[index];
      const matchesImpact = impact === "all" || event.impact === impact;
      const matchesQuery = !query || `${event.impact} ${event.source} ${event.problem} ${event.state}`.toLowerCase().includes(query);
      const show = matchesImpact && matchesQuery;
      row.hidden = !show;
      if (show) visible += 1;
    });
    rowCount.textContent = `${visible} shown`;
  };

  search.addEventListener("input", apply);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      impact = button.dataset.impact;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      apply();
    });
  });
}

function buildStandaloneHtml(reports) {
  const normalizedReports = reports.map((report, index) => ({
    ...report,
    id: report.id || `export-report-${index}`
  }));
  const markup = normalizedReports.map(reportCardMarkup).join("");
  const setupScript = `
    const exportedReports = ${JSON.stringify(normalizedReports)};
    ${escapeScript(wireEventLogControls.toString())}
    ${escapeScript(wireReliabilityControls.toString())}
    ${escapeScript(wireReliabilityFilter.toString())}
    exportedReports.forEach((report) => {
      const card = document.querySelector('[data-report-id="' + report.id + '"]');
      if (!card) return;
      if (report.type === "evtx") {
        wireEventLogControls(card, report.events);
      } else {
        wireReliabilityControls(card, report);
      }
      const button = card.querySelector("[data-download-report]");
      if (button) button.remove();
    });
  `;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aftershock Diagnostics Reports</title>
<style>${EXPORT_CSS}
${getLinkedStyles()}</style>
</head>
<body>
<main class="app-shell">
  <section class="report-area">
    <article class="report-preview">${markup}</article>
  </section>
</main>
<script>${setupScript}<\/script>
</body>
</html>`;
}

function getLinkedStyles() {
  return Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");
}

function child(node, localName) {
  if (!node) return null;
  return Array.from(node.children).find((item) => item.localName === localName) || null;
}

function text(node) {
  return node?.textContent?.trim() || "";
}

function childTextOrAttr(node, name) {
  return text(child(node, name)) || node.getAttribute(name) || node.getAttribute(name.toLowerCase()) || "";
}

function stripBom(value) {
  return value.replace(/^\uFEFF/, "").trimStart();
}

function levelName(level) {
  return {
    1: "Critical",
    2: "Error",
    3: "Warning",
    4: "Information"
  }[level] || "Unknown";
}

function levelClass(level) {
  return {
    1: "critical",
    2: "error",
    3: "warning",
    4: "info"
  }[level] || "info";
}

function formatDate(date) {
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-AU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(date);
}

function formatShortDate(date) {
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-AU", {
    day: "2-digit",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function formatGeneratedDate(date) {
  if (!date || Number.isNaN(date.getTime())) return "Unknown";
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(date);
}

function round(value, places) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeScript(value) {
  return value.replaceAll("</script", "<\\/script");
}
