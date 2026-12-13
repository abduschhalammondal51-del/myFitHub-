const STORAGE_KEYS = {
  ENTRIES: "myfithub_entries_v2",
  GOAL: "myfithub_weekly_goal_v2",
  THEME: "myfithub_theme_v2",
  REMINDERS: "myfithub_reminders_v2",
  HABITS: "myfithub_habits_v2",
  QUICK_NOTES: "myfithub_quick_notes_v2",
  USER_NAME: "myfithub_user_name_v2"
};

const DEFAULT_GOAL = 210;
const GOAL_BOOST_STEP = 15;

const WEEKLY_SCHEDULE = {
  Sun: [
    { time: "07:00 AM", title: "Light Walk & Mobility", note: "20 min · Gentle warm-up" },
    { time: "05:30 PM", title: "Week Planning & Stretch", note: "15 min · Set weekly goal" }
  ],
  Mon: [
    { time: "06:45 AM", title: "Outdoor Run or Walk", note: "30 min · Cardio base" },
    { time: "06:00 PM", title: "Calisthenics Core", note: "20 min · Push, squat, plank" }
  ],
  Tue: [
    { time: "07:00 AM", title: "Cycling Endurance", note: "35 min · Steady pace" },
    { time: "06:30 PM", title: "Posture & Mobility", note: "15 min · Neck & back release" }
  ],
  Wed: [
    { time: "06:45 AM", title: "Brisk Walking", note: "25 min · Active recovery" },
    { time: "05:45 PM", title: "Field Sports / Agility", note: "40 min · Footwork & play" }
  ],
  Thu: [
    { time: "07:00 AM", title: "Bodyweight Circuit", note: "25 min · Strength & stamina" },
    { time: "06:15 PM", title: "Evening Walk", note: "20 min · Unwind after study" }
  ],
  Fri: [
    { time: "06:45 AM", title: "Running Intervals", note: "30 min · Moderate effort" },
    { time: "06:00 PM", title: "Full-Body Stretch", note: "15 min · Flexibility" }
  ],
  Sat: [
    { time: "07:30 AM", title: "Long Cycling or Walk", note: "45 min · Weekend movement" },
    { time: "05:00 PM", title: "Weekly Review", note: "15 min · Check 7-day progress" }
  ]
};

const DEFAULT_HABITS = [
  { id: "habit-hydration", label: "Drink water across study blocks" },
  { id: "habit-break", label: "Take a 5-minute screen & posture break" },
  { id: "habit-move", label: "Complete at least 20 minutes of movement" },
  { id: "habit-stretch", label: "Do light evening stretching" }
];

const SAMPLE_ENTRIES = [
  {
    id: "sample-1",
    date: getOffsetDateString(-1),
    activity: "Running",
    minutes: 35,
    energy: 4
  },
  {
    id: "sample-2",
    date: getOffsetDateString(-2),
    activity: "Calisthenics",
    minutes: 25,
    energy: 5
  },
  {
    id: "sample-3",
    date: getOffsetDateString(-4),
    activity: "Walking",
    minutes: 30,
    energy: 4
  },
  {
    id: "sample-4",
    date: getOffsetDateString(-6),
    activity: "Cycling",
    minutes: 45,
    energy: 4
  },
  {
    id: "sample-5",
    date: getOffsetDateString(-8),
    activity: "Mobility",
    minutes: 20,
    energy: 4
  }
];

let entries = [];
let reminders = [];
let habitState = { date: getTodayString(), completedIds: [] };
let quickNotesText = "";
let userName = "";
let weeklyGoal = DEFAULT_GOAL;
let activeTab = "overview";
let selectedCalendarDate = getTodayString();
let selectedDay = "Sun";
let timerSeconds = 0;
let timerInterval = null;

// DOM references
const liveClockEl = document.getElementById("liveClock");
const themeButtons = document.querySelectorAll(".theme-btn");
const userGreetingEl = document.getElementById("userGreeting");
const editNameBtn = document.getElementById("editNameBtn");
const nameEditRowEl = document.getElementById("nameEditRow");
const userNameInput = document.getElementById("userNameInput");
const saveNameBtn = document.getElementById("saveNameBtn");

const heroGoalSummaryEl = document.getElementById("heroGoalSummary");
const heroStreakSummaryEl = document.getElementById("heroStreakSummary");
const personalBestTextEl = document.getElementById("personalBestText");
const heroChallengeStatusEl = document.getElementById("heroChallengeStatus");
const boostWeeklyBtn = document.getElementById("boostWeeklyBtn");
const quickStartTimerBtn = document.getElementById("quickStartTimerBtn");
const moveChips = document.querySelectorAll(".move-chip");

const navTabs = document.querySelectorAll(".nav-tab");
const bottomTabs = document.querySelectorAll(".bottom-tab");
const tabPanels = document.querySelectorAll(".tab-panel");

const streakBadge = document.getElementById("streakBadge");
const alertsContainer = document.getElementById("alertsContainer");

const last7MinutesEl = document.getElementById("last7Minutes");
const activeDays7dEl = document.getElementById("activeDays7d");
const avgEnergyEl = document.getElementById("avgEnergy");
const weeklyGoalInput = document.getElementById("weeklyGoalInput");
const saveGoalBtn = document.getElementById("saveGoalBtn");
const goalProgressBar = document.getElementById("goalProgressBar");
const goalProgressText = document.getElementById("goalProgressText");
const goalRemainingText = document.getElementById("goalRemainingText");

const whatToDoNowBox = document.getElementById("whatToDoNowBox");
const jumpToFormBtn = document.getElementById("jumpToFormBtn");
const loadSampleBtn = document.getElementById("loadSampleBtn");

const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const calendarGridEl = document.getElementById("calendarGrid");
const calendarDaySummaryEl = document.getElementById("calendarDaySummary");

const reminderCountLabel = document.getElementById("reminderCountLabel");
const reminderForm = document.getElementById("reminderForm");
const reminderTextInput = document.getElementById("reminderText");
const reminderTimeInput = document.getElementById("reminderTime");
const reminderError = document.getElementById("reminderError");
const remindersListEl = document.getElementById("remindersList");

const quickNotesArea = document.getElementById("quickNotesArea");
const saveNotesBtn = document.getElementById("saveNotesBtn");
const notesSavedStatus = document.getElementById("notesSavedStatus");

const logSection = document.getElementById("logSection");
const timerPanel = document.getElementById("timerPanel");
const formTitle = document.getElementById("formTitle");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const activityForm = document.getElementById("activityForm");
const editIdInput = document.getElementById("editId");
const dateInput = document.getElementById("activityDate");
const typeInput = document.getElementById("activityType");
const minutesInput = document.getElementById("activityMinutes");
const energyInput = document.getElementById("energyAfter");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");
const clearDataBtn = document.getElementById("clearDataBtn");
const presetButtons = document.querySelectorAll(".chip-btn:not(.move-chip)");

const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimerBtn");
const pauseTimerBtn = document.getElementById("pauseTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");
const applyTimerBtn = document.getElementById("applyTimerBtn");

const activityChartCanvas = document.getElementById("activityChart");
const chartLegendEl = document.getElementById("chartLegend");
const trendChartCanvas = document.getElementById("trendChart");
const energyInsightBox = document.getElementById("energyInsightBox");
const focusBreakdownCanvas = document.getElementById("focusBreakdownChart");
const focusBreakdownStatsEl = document.getElementById("focusBreakdownStats");

const programTiles = document.querySelectorAll(".program-tile");
const dayTabs = document.querySelectorAll(".day-tab");
const scheduleListEl = document.getElementById("scheduleList");

const habitsSummaryBadge = document.getElementById("habitsSummaryBadge");
const habitsListEl = document.getElementById("habitsList");

const historyCountText = document.getElementById("historyCountText");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dateRangeFilter = document.getElementById("dateRangeFilter");
const customDateRangeBox = document.getElementById("customDateRangeBox");
const startDateFilter = document.getElementById("startDateFilter");
const endDateFilter = document.getElementById("endDateFilter");
const historyListEl = document.getElementById("historyList");

// Date helpers (local YYYY-MM-DD)
function formatLocalDate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayString() {
  return formatLocalDate(new Date());
}

function getOffsetDateString(dayOffset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + dayOffset);
  return formatLocalDate(d);
}

function parseDateLocal(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const parsed = new Date(y, m - 1, d);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() !== m - 1 ||
    parsed.getDate() !== d
  ) {
    return null;
  }
  parsed.setHours(0, 0, 0, 0);
  return parsed;
}

function daysBetween(startDateStr, endDateStr) {
  const start = parseDateLocal(startDateStr);
  const end = parseDateLocal(endDateStr);
  if (!start || !end) return 0;
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((end.getTime() - start.getTime()) / msPerDay);
}

function updateClockDisplay() {
  if (!liveClockEl) return;
  const now = new Date();
  liveClockEl.textContent = now.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// Synchronized 4-Tab switching across top and bottom bars
function switchTab(tabKey, shouldScrollTop = false) {
  const validTabs = ["overview", "log-timer", "plans-habits", "history"];
  activeTab = validTabs.includes(tabKey) ? tabKey : "overview";

  navTabs.forEach((btn) => {
    const isMatch = btn.dataset.tab === activeTab;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-selected", String(isMatch));
  });

  bottomTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${activeTab}`);
  });

  if (activeTab === "overview") {
    renderCalendar();
    renderCharts();
  }

  if (shouldScrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Greeting & user name
function renderGreeting() {
  if (!userGreetingEl) return;
  const clean = userName.trim();
  userGreetingEl.textContent = clean ? `Hi ${clean}` : "Hi Friend";
}

function toggleNameEditRow() {
  if (!nameEditRowEl || !userNameInput) return;
  nameEditRowEl.classList.toggle("hidden");
  if (!nameEditRowEl.classList.contains("hidden")) {
    userNameInput.value = userName;
    userNameInput.focus();
  }
}

function handleSaveName() {
  if (!userNameInput || !nameEditRowEl) return;
  userName = userNameInput.value.trim().slice(0, 24);
  localStorage.setItem(STORAGE_KEYS.USER_NAME, userName);
  nameEditRowEl.classList.add("hidden");
  renderGreeting();
}

// State loading & saving (localStorage)
function loadState() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  applyTheme(savedTheme, false);

  userName = localStorage.getItem(STORAGE_KEYS.USER_NAME) || "";
  renderGreeting();

  const savedGoal = Number(localStorage.getItem(STORAGE_KEYS.GOAL));
  weeklyGoal = Number.isFinite(savedGoal) && savedGoal >= 10 ? savedGoal : DEFAULT_GOAL;
  weeklyGoalInput.value = weeklyGoal;

  try {
    const rawEntries = JSON.parse(localStorage.getItem(STORAGE_KEYS.ENTRIES) || "[]");
    entries = Array.isArray(rawEntries) ? rawEntries : [];
  } catch {
    entries = [];
  }

  try {
    const rawReminders = JSON.parse(localStorage.getItem(STORAGE_KEYS.REMINDERS) || "[]");
    reminders = Array.isArray(rawReminders) ? rawReminders : [];
  } catch {
    reminders = [];
  }

  const todayStr = getTodayString();
  selectedCalendarDate = todayStr;

  try {
    const rawHabits = JSON.parse(localStorage.getItem(STORAGE_KEYS.HABITS) || "null");
    if (rawHabits && rawHabits.date === todayStr && Array.isArray(rawHabits.completedIds)) {
      habitState = { date: todayStr, completedIds: rawHabits.completedIds };
    } else {
      habitState = { date: todayStr, completedIds: [] };
    }
  } catch {
    habitState = { date: todayStr, completedIds: [] };
  }

  quickNotesText = localStorage.getItem(STORAGE_KEYS.QUICK_NOTES) || "";
  if (quickNotesArea) {
    quickNotesArea.value = quickNotesText;
  }

  dateInput.value = todayStr;
}

function saveEntries() {
  localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
}

function saveReminders() {
  localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
}

function saveHabits() {
  localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habitState));
}

function saveQuickNotes() {
  quickNotesText = quickNotesArea.value;
  localStorage.setItem(STORAGE_KEYS.QUICK_NOTES, quickNotesText);
  if (notesSavedStatus) {
    notesSavedStatus.textContent = "Saved just now";
  }
  renderCharts();
}

function saveGoal() {
  const val = Number(weeklyGoalInput.value);
  if (!Number.isFinite(val) || val < 10 || val > 5000) {
    formError.textContent = "Please enter a weekly goal between 10 and 5,000 minutes.";
    switchTab("log-timer", false);
    return;
  }
  formError.textContent = "";
  weeklyGoal = Math.round(val);
  weeklyGoalInput.value = weeklyGoal;
  localStorage.setItem(STORAGE_KEYS.GOAL, String(weeklyGoal));
  renderAll();
}

function handleGoalBoost() {
  weeklyGoal = Math.min(5000, weeklyGoal + GOAL_BOOST_STEP);
  weeklyGoalInput.value = weeklyGoal;
  localStorage.setItem(STORAGE_KEYS.GOAL, String(weeklyGoal));
  renderAll();
}

// Theme switching (light, dark, calm)
function applyTheme(themeName, shouldRedrawCharts = true) {
  const validThemes = ["light", "dark", "calm"];
  const chosen = validThemes.includes(themeName) ? themeName : "light";
  document.documentElement.setAttribute("data-theme", chosen);
  localStorage.setItem(STORAGE_KEYS.THEME, chosen);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeValue === chosen);
  });

  if (shouldRedrawCharts && activeTab === "overview") {
    renderCharts();
  }
}

// Validation for F1
function validateEntryInput(dateStr, activity, minutesRaw, energyRaw) {
  const todayStr = getTodayString();
  const parsedDate = parseDateLocal(dateStr);

  if (!parsedDate) {
    return "Please enter a valid calendar date.";
  }
  if (dateStr > todayStr) {
    return "Future dates are not allowed. Choose today or an earlier date.";
  }
  if (!activity || !activity.trim()) {
    return "Please select an activity type.";
  }

  const minutes = Number(minutesRaw);
  if (!Number.isFinite(minutes) || minutes <= 0 || !Number.isInteger(minutes)) {
    return "Minutes must be a positive whole number (1 or more).";
  }
  if (minutes > 1440) {
    return "Minutes cannot exceed 1,440 in a single day.";
  }

  const energy = Number(energyRaw);
  if (!Number.isInteger(energy) || energy < 1 || energy > 5) {
    return "Energy rating must be a number from 1 to 5.";
  }

  return "";
}

// Add / Edit activity (F1 & F3)
function handleFormSubmit(event) {
  event.preventDefault();
  const dateVal = dateInput.value;
  const activityVal = typeInput.value;
  const minutesVal = minutesInput.value;
  const energyVal = energyInput.value;
  const editingId = editIdInput.value;

  const errorMsg = validateEntryInput(dateVal, activityVal, minutesVal, energyVal);
  if (errorMsg) {
    formError.textContent = errorMsg;
    return;
  }

  formError.textContent = "";
  const cleanMinutes = Number(minutesVal);
  const cleanEnergy = Number(energyVal);

  if (editingId) {
    entries = entries.map((item) =>
      item.id === editingId
        ? { ...item, date: dateVal, activity: activityVal, minutes: cleanMinutes, energy: cleanEnergy }
        : item
    );
    resetFormMode();
  } else {
    const newEntry = {
      id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: dateVal,
      activity: activityVal,
      minutes: cleanMinutes,
      energy: cleanEnergy
    };
    entries.unshift(newEntry);
    minutesInput.value = "";
    energyInput.value = "";
    dateInput.value = getTodayString();
  }

  saveEntries();
  renderAll();
}

function startEditEntry(id) {
  const target = entries.find((item) => item.id === id);
  if (!target) return;

  editIdInput.value = target.id;
  dateInput.value = target.date;
  typeInput.value = target.activity;
  minutesInput.value = target.minutes;
  energyInput.value = target.energy;

  formTitle.textContent = "Edit Activity";
  submitBtn.textContent = "Update Entry";
  cancelEditBtn.classList.remove("hidden");
  formError.textContent = "";

  switchTab("log-timer", false);
  logSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetFormMode() {
  editIdInput.value = "";
  formTitle.textContent = "Log Activity";
  submitBtn.textContent = "Save Entry";
  cancelEditBtn.classList.add("hidden");
  formError.textContent = "";
  minutesInput.value = "";
  energyInput.value = "";
  dateInput.value = getTodayString();
}

function deleteEntry(id) {
  if (editIdInput.value === id) {
    resetFormMode();
  }
  entries = entries.filter((item) => item.id !== id);
  saveEntries();
  renderAll();
}

function loadSampleData() {
  entries = SAMPLE_ENTRIES.map((item) => ({ ...item }));
  saveEntries();
  resetFormMode();
  renderAll();
}

function resetAllAppData() {
  entries = [];
  reminders = [];
  habitState = { date: getTodayString(), completedIds: [] };
  quickNotesText = "";
  if (quickNotesArea) quickNotesArea.value = "";
  if (notesSavedStatus) notesSavedStatus.textContent = "Cleared";
  weeklyGoal = DEFAULT_GOAL;
  weeklyGoalInput.value = DEFAULT_GOAL;
  localStorage.removeItem(STORAGE_KEYS.ENTRIES);
  localStorage.removeItem(STORAGE_KEYS.REMINDERS);
  localStorage.removeItem(STORAGE_KEYS.HABITS);
  localStorage.removeItem(STORAGE_KEYS.QUICK_NOTES);
  localStorage.removeItem(STORAGE_KEYS.GOAL);
  resetFormMode();
  renderAll();
}

// Last 7 days ("this week" = today and previous 6 days)
function getLast7DaysEntries() {
  const cutoffStr = getOffsetDateString(-6);
  const todayStr = getTodayString();
  return entries.filter((item) => item.date >= cutoffStr && item.date <= todayStr);
}

// Consecutive active-day streak
function calculateStreak() {
  if (entries.length === 0) return 0;
  const uniqueDates = new Set(entries.map((e) => e.date));
  const todayStr = getTodayString();
  const yesterdayStr = getOffsetDateString(-1);

  let offset = 0;
  if (uniqueDates.has(todayStr)) {
    offset = 0;
  } else if (uniqueDates.has(yesterdayStr)) {
    offset = -1;
  } else {
    return 0;
  }

  let streak = 0;
  while (uniqueDates.has(getOffsetDateString(offset))) {
    streak += 1;
    offset -= 1;
  }
  return streak;
}

// Personal Best (highest minutes, then highest energy)
function calculatePersonalBest() {
  if (entries.length === 0) return "Personal Best: None yet";
  const best = [...entries].sort(
    (a, b) => b.minutes - a.minutes || b.energy - a.energy
  )[0];
  return `Personal Best: ${best.activity} · ${best.minutes}m (E${best.energy}/5)`;
}

// Dashboard, Hero Highlight Box, Smart Alerts (F5 & F6), and What To Do Now
function renderDashboardAlertsAndGuidance() {
  const last7 = getLast7DaysEntries();
  const last7Minutes = last7.reduce((sum, item) => sum + item.minutes, 0);
  const activeDaysSet = new Set(last7.map((item) => item.date));
  const activeDaysCount = activeDaysSet.size;

  const avgEnergy =
    entries.length > 0
      ? (entries.reduce((sum, item) => sum + item.energy, 0) / entries.length).toFixed(1)
      : "0.0";

  last7MinutesEl.textContent = String(last7Minutes);
  activeDays7dEl.textContent = String(activeDaysCount);
  avgEnergyEl.textContent = `${avgEnergy} / 5`;

  const percent = Math.min(100, Math.round((last7Minutes / weeklyGoal) * 100));
  const remaining = Math.max(0, weeklyGoal - last7Minutes);

  goalProgressBar.style.width = `${percent}%`;
  goalProgressText.textContent = `${last7Minutes} / ${weeklyGoal} min (${percent}%)`;
  goalRemainingText.textContent =
    remaining > 0 ? `${remaining} min left` : "Weekly goal reached";

  const streak = calculateStreak();
  const streakLabel = `${streak} ${streak === 1 ? "day" : "days"}`;
  streakBadge.textContent = `Streak: ${streakLabel}`;

  if (heroGoalSummaryEl) {
    heroGoalSummaryEl.textContent = `${last7Minutes} / ${weeklyGoal} min`;
  }
  if (heroStreakSummaryEl) {
    const goalNote = remaining > 0 ? `${remaining} min to target` : "Target reached";
    heroStreakSummaryEl.textContent = `${streak}d streak · ${goalNote}`;
  }
  if (personalBestTextEl) {
    personalBestTextEl.textContent = calculatePersonalBest();
  }
  if (heroChallengeStatusEl) {
    const doneToday = habitState.completedIds.length;
    heroChallengeStatusEl.textContent = `${doneToday} / ${DEFAULT_HABITS.length} today`;
  }

  const alerts = [];
  const todayStr = getTodayString();
  let daysSinceLast = null;

  if (entries.length === 0) {
    alerts.push({
      cls: "warn",
      text: `No activity logged yet as of ${todayStr}. Log a session or load sample data to begin.`
    });
  } else {
    const sortedDates = [...entries.map((e) => e.date)].sort();
    const latestDateStr = sortedDates[sortedDates.length - 1];
    daysSinceLast = daysBetween(latestDateStr, todayStr);

    if (daysSinceLast >= 3) {
      alerts.push({
        cls: "warn",
        text: `No activity logged for ${daysSinceLast} days (last entry: ${latestDateStr}). Time to move!`
      });
    } else if (daysSinceLast === 1) {
      alerts.push({
        cls: "",
        text: `Last activity was 1 day ago (${latestDateStr}). Keep your momentum going today.`
      });
    } else {
      alerts.push({
        cls: "ok",
        text: `Activity logged today (${todayStr}). Nice consistency.`
      });
    }
  }

  if (remaining > 0) {
    alerts.push({
      cls: "",
      text: `You're ${remaining} minutes short of this week's ${weeklyGoal}-minute goal.`
    });
  } else {
    alerts.push({
      cls: "ok",
      text: `Weekly goal complete (${last7Minutes}/${weeklyGoal} min in the last 7 days).`
    });
  }

  alertsContainer.innerHTML = alerts
    .map((a) => `<div class="alert-row ${a.cls}">${escapeHtml(a.text)}</div>`)
    .join("");

  const hour = new Date().getHours();
  const timeBucket = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";
  const loggedToday = entries.some((e) => e.date === todayStr);

  let guidanceText = "";
  if (daysSinceLast !== null && daysSinceLast >= 3) {
    guidanceText = `${timeBucket} focus: Start with a gentle 15–20 minute walk or mobility session to break the ${daysSinceLast}-day gap.`;
  } else if (!loggedToday && remaining > 0) {
    guidanceText = `${timeBucket} focus: Log a quick 20–30 minute session today to chip away at the ${remaining} minutes remaining this week.`;
  } else if (reminders.length > 0) {
    const firstRem = reminders[0];
    guidanceText = `${timeBucket} focus: Next reminder — "${firstRem.text}"${firstRem.time ? ` at ${firstRem.time}` : ""}.`;
  } else {
    guidanceText = `${timeBucket} focus: Check your 7-day movement trend or mark today's daily habits.`;
  }

  whatToDoNowBox.textContent = guidanceText;
}

// Monthly Calendar on Overview
function renderCalendar() {
  if (!calendarGridEl || !calendarMonthLabel || !calendarDaySummaryEl) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayStr = getTodayString();

  calendarMonthLabel.textContent = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const loggedDatesSet = new Set(entries.map((e) => e.date));
  const cells = [];

  for (let i = 0; i < firstDayIndex; i += 1) {
    cells.push(`<button type="button" class="cal-day-btn empty" disabled aria-hidden="true"></button>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const isToday = dateStr === todayStr;
    const isSelected = dateStr === selectedCalendarDate;
    const hasLog = loggedDatesSet.has(dateStr);

    const classes = ["cal-day-btn"];
    if (isToday) classes.push("today");
    if (isSelected) classes.push("selected");
    if (hasLog) classes.push("has-log");

    cells.push(
      `<button type="button" class="${classes.join(" ")}" onclick="selectCalendarDate('${dateStr}')">${day}</button>`
    );
  }

  calendarGridEl.innerHTML = cells.join("");

  const dayEntries = entries.filter((e) => e.date === selectedCalendarDate);
  const totalDayMin = dayEntries.reduce((sum, e) => sum + e.minutes, 0);

  if (dayEntries.length === 0) {
    calendarDaySummaryEl.textContent = `${selectedCalendarDate}: No logged activities.`;
  } else {
    const names = dayEntries.map((e) => `${e.activity} (${e.minutes}m)`).join(", ");
    calendarDaySummaryEl.textContent = `${selectedCalendarDate}: ${totalDayMin} min total — ${names}`;
  }
}

function selectCalendarDate(dateStr) {
  selectedCalendarDate = dateStr;
  renderCalendar();
}

// Reminders
function handleReminderSubmit(event) {
  event.preventDefault();
  const textVal = reminderTextInput.value.trim();
  const timeVal = reminderTimeInput.value;

  if (!textVal) {
    reminderError.textContent = "Please enter a reminder note.";
    return;
  }

  reminderError.textContent = "";
  reminders.unshift({
    id: `rem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: textVal,
    time: timeVal || ""
  });
  reminderTextInput.value = "";
  reminderTimeInput.value = "";
  saveReminders();
  renderReminders();
  renderDashboardAlertsAndGuidance();
  renderCharts();
}

function deleteReminder(id) {
  reminders = reminders.filter((r) => r.id !== id);
  saveReminders();
  renderReminders();
  renderDashboardAlertsAndGuidance();
  renderCharts();
}

function renderReminders() {
  reminderCountLabel.textContent = `${reminders.length} active`;
  if (reminders.length === 0) {
    remindersListEl.innerHTML = `<div class="empty-note">No reminders saved yet. Add one above.</div>`;
    return;
  }

  remindersListEl.innerHTML = reminders
    .map(
      (r) => `
      <div class="mini-item">
        <div>
          <strong>${escapeHtml(r.text)}</strong>
          ${r.time ? `<div class="history-sub">Time: ${escapeHtml(r.time)}</div>` : ""}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" onclick="deleteReminder('${r.id}')">Remove</button>
      </div>
    `
    )
    .join("");
}

// Weekly schedule tabs
function renderSchedule() {
  dayTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.day === selectedDay);
  });

  const items = WEEKLY_SCHEDULE[selectedDay] || [];
  scheduleListEl.innerHTML = items
    .map(
      (item) => `
      <div class="mini-item">
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <div class="history-sub">${escapeHtml(item.time)} · ${escapeHtml(item.note)}</div>
        </div>
      </div>
    `
    )
    .join("");
}

// Daily habits checklist
function toggleHabit(habitId) {
  const todayStr = getTodayString();
  if (habitState.date !== todayStr) {
    habitState = { date: todayStr, completedIds: [] };
  }

  const idx = habitState.completedIds.indexOf(habitId);
  if (idx >= 0) {
    habitState.completedIds.splice(idx, 1);
  } else {
    habitState.completedIds.push(habitId);
  }
  saveHabits();
  renderHabits();
  renderDashboardAlertsAndGuidance();
  renderCharts();
}

function renderHabits() {
  const todayStr = getTodayString();
  if (habitState.date !== todayStr) {
    habitState = { date: todayStr, completedIds: [] };
  }

  const doneCount = habitState.completedIds.length;
  habitsSummaryBadge.textContent = `${doneCount} / ${DEFAULT_HABITS.length} completed today`;

  habitsListEl.innerHTML = DEFAULT_HABITS.map((h) => {
    const isDone = habitState.completedIds.includes(h.id);
    return `
      <div class="habit-item ${isDone ? "done" : ""}" role="button" tabindex="0" onclick="toggleHabit('${h.id}')">
        <span>${escapeHtml(h.label)}</span>
        <strong>${isDone ? "Done" : "Mark"}</strong>
      </div>
    `;
  }).join("");
}

// Filtering and search (F4)
function getFilteredEntries() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const rangeMode = dateRangeFilter.value;
  const todayStr = getTodayString();
  const weekStartStr = getOffsetDateString(-6);
  const fromStr = startDateFilter.value;
  const toStr = endDateFilter.value;

  return entries.filter((item) => {
    const matchesSearch =
      !query ||
      item.activity.toLowerCase().includes(query) ||
      item.date.toLowerCase().includes(query);

    const matchesCategory = category === "ALL" || item.activity === category;

    let matchesDate = true;
    if (rangeMode === "THIS_WEEK") {
      matchesDate = item.date >= weekStartStr && item.date <= todayStr;
    } else if (rangeMode === "CUSTOM") {
      if (fromStr && item.date < fromStr) matchesDate = false;
      if (toStr && item.date > toStr) matchesDate = false;
    }

    return matchesSearch && matchesCategory && matchesDate;
  });
}

// Render saved history (F2 & F3)
function renderHistory() {
  const filtered = getFilteredEntries();
  historyCountText.textContent = `${filtered.length} ${filtered.length === 1 ? "record" : "records"}`;

  if (filtered.length === 0) {
    historyListEl.innerHTML = `<div class="empty-note">No records match the current filter.</div>`;
    return;
  }

  historyListEl.innerHTML = filtered
    .map(
      (item) => `
      <div class="history-card-row">
        <div>
          <div class="history-title">${escapeHtml(item.activity)} · ${item.minutes} min</div>
          <div class="history-sub">Date: ${escapeHtml(item.date)} · Energy after: ${item.energy}/5</div>
        </div>
        <div class="history-btns">
          <button type="button" class="btn btn-secondary btn-sm" onclick="startEditEntry('${item.id}')">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteEntry('${item.id}')">Delete</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Canvas charts, Focus Breakdown & Energy Insight (F5)
function getThemeColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    bgCard: styles.getPropertyValue("--bg-dark-card").trim() || "#222b38",
    textMain: styles.getPropertyValue("--text-main").trim() || "#1a202c",
    textMuted: styles.getPropertyValue("--text-muted").trim() || "#4a5568",
    textOnDark: styles.getPropertyValue("--text-on-dark").trim() || "#eef2f7",
    border: styles.getPropertyValue("--border-subtle").trim() || "#cfd6e0",
    accent: styles.getPropertyValue("--accent").trim() || "#335c81",
    success: styles.getPropertyValue("--success").trim() || "#246a4f",
    warning: styles.getPropertyValue("--warning").trim() || "#8c5a19"
  };
}

function setupCanvasContext(canvasEl, cssWidth, cssHeight) {
  if (!canvasEl || !canvasEl.getContext) return null;
  const ctx = canvasEl.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const measuredW = cssWidth || canvasEl.clientWidth || 400;
  if (measuredW <= 0) return null;
  canvasEl.width = Math.round(measuredW * dpr);
  canvasEl.height = Math.round(cssHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, measuredW, cssHeight);
  return { ctx, cssWidth: measuredW, cssHeight };
}

function renderCategoryChart(colors) {
  const info = setupCanvasContext(activityChartCanvas, null, 205);
  if (!info) return;
  const { ctx, cssWidth, cssHeight } = info;

  const categories = ["Walking", "Running", "Cycling", "Sports", "Calisthenics", "Mobility"];
  const palette = [colors.accent, colors.success, "#b7791f", "#5a67d8", "#b83280", "#2c7a7b"];

  const totals = categories.map((cat) =>
    entries.filter((e) => e.activity === cat).reduce((sum, e) => sum + e.minutes, 0)
  );

  const maxVal = Math.max(15, ...totals);
  const padL = 34;
  const padR = 10;
  const padT = 18;
  const padB = 34;
  const plotW = Math.max(50, cssWidth - padL - padR);
  const plotH = Math.max(50, cssHeight - padT - padB);

  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH);
  ctx.lineTo(padL + plotW, padT + plotH);
  ctx.stroke();

  ctx.fillStyle = colors.textMuted;
  ctx.font = "10px system-ui, sans-serif";
  ctx.fillText(String(maxVal), 4, padT + 9);
  ctx.fillText("0", 16, padT + plotH);

  const slotW = plotW / categories.length;
  const barW = Math.max(12, Math.min(30, slotW * 0.52));

  categories.forEach((cat, i) => {
    const val = totals[i];
    const h = (val / maxVal) * (plotH - 10);
    const x = padL + i * slotW + (slotW - barW) / 2;
    const y = padT + plotH - h;

    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(x, y, barW, h);

    if (val > 0) {
      ctx.fillStyle = colors.textMain;
      ctx.font = "bold 10px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(val), x + barW / 2, Math.max(padT + 9, y - 3));
    }

    ctx.fillStyle = colors.textMuted;
    ctx.font = "10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(cat.slice(0, 4), x + barW / 2, padT + plotH + 14);
  });

  ctx.textAlign = "left";

  chartLegendEl.innerHTML = categories
    .map(
      (cat, i) => `
      <span class="legend-chip">
        <span class="legend-dot" style="background:${palette[i % palette.length]};"></span>
        ${escapeHtml(cat)}: ${totals[i]}m
      </span>
    `
    )
    .join("");
}

function renderTrendChart(colors) {
  const info = setupCanvasContext(trendChartCanvas, null, 180);
  if (!info) return;
  const { ctx, cssWidth, cssHeight } = info;

  const days = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const dateStr = getOffsetDateString(offset);
    const parsed = parseDateLocal(dateStr);
    const label = parsed
      ? parsed.toLocaleDateString("en-US", { weekday: "short" })
      : dateStr.slice(5);
    const dayMin = entries
      .filter((e) => e.date === dateStr)
      .reduce((sum, e) => sum + e.minutes, 0);
    days.push({ label, minutes: dayMin });
  }

  const maxMin = Math.max(15, ...days.map((d) => d.minutes));
  const padL = 34;
  const padR = 12;
  const padT = 16;
  const padB = 28;
  const plotW = Math.max(50, cssWidth - padL - padR);
  const plotH = Math.max(50, cssHeight - padT - padB);

  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padL, padT + plotH);
  ctx.lineTo(padL + plotW, padT + plotH);
  ctx.stroke();

  ctx.fillStyle = colors.textMuted;
  ctx.font = "10px system-ui, sans-serif";
  ctx.fillText(String(maxMin), 4, padT + 9);
  ctx.fillText("0", 16, padT + plotH);

  const stepX = plotW / Math.max(1, days.length - 1);
  const points = days.map((d, idx) => {
    const x = padL + idx * stepX;
    const y = padT + plotH - (d.minutes / maxMin) * (plotH - 10);
    return { x, y, ...d };
  });

  ctx.strokeStyle = colors.accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  points.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.stroke();

  points.forEach((pt) => {
    ctx.fillStyle = colors.accent;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = colors.textMuted;
    ctx.font = "10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pt.label, pt.x, padT + plotH + 14);
  });
  ctx.textAlign = "left";

  if (entries.length === 0) {
    energyInsightBox.textContent = "Energy insight: Log sessions with energy ratings (1–5) to see patterns.";
  } else {
    const byAct = {};
    entries.forEach((e) => {
      if (!byAct[e.activity]) byAct[e.activity] = { mins: 0, energySum: 0, count: 0 };
      byAct[e.activity].mins += e.minutes;
      byAct[e.activity].energySum += e.energy;
      byAct[e.activity].count += 1;
    });
    const best = Object.entries(byAct)
      .map(([act, st]) => ({
        act,
        mins: st.mins,
        avgE: st.energySum / st.count
      }))
      .sort((a, b) => b.avgE - a.avgE || b.mins - a.mins)[0];

    energyInsightBox.textContent = `Energy insight: Highest average post-session energy (${best.avgE.toFixed(1)}/5) appears in ${best.act} (${best.mins} total min logged).`;
  }
}

function renderFocusBreakdownChart(colors) {
  const info = setupCanvasContext(focusBreakdownCanvas, 160, 160);
  if (!info || !focusBreakdownStatsEl) return;
  const { ctx, cssWidth, cssHeight } = info;

  const last7Min = getLast7DaysEntries().reduce((sum, e) => sum + e.minutes, 0);
  const habitsDone = habitState.completedIds.length;
  const reminderCount = reminders.length;

  const segments = [
    { label: "Movement (7d min)", value: last7Min, color: "#7da2c4" },
    { label: "Habits Done Today", value: habitsDone * 10, displayVal: `${habitsDone}/${DEFAULT_HABITS.length}`, color: "#68b895" },
    { label: "Active Reminders", value: reminderCount * 10, displayVal: String(reminderCount), color: "#d4a359" }
  ];

  const totalWeight = segments.reduce((sum, s) => sum + s.value, 0);
  const cx = cssWidth / 2;
  const cy = cssHeight / 2;
  const outerR = 62;
  const innerR = 40;

  if (totalWeight <= 0) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = outerR - innerR;
    ctx.beginPath();
    ctx.arc(cx, cy, (outerR + innerR) / 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = colors.textOnDark;
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("0%", cx, cy);
  } else {
    let startAngle = -Math.PI / 2;
    segments.forEach((seg) => {
      if (seg.value <= 0) return;
      const sliceAngle = (seg.value / totalWeight) * Math.PI * 2;
      ctx.fillStyle = seg.color;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerR, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fill();
      startAngle += sliceAngle;
    });

    ctx.fillStyle = colors.bgCard;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.fill();

    const pct = Math.min(100, Math.round((last7Min / weeklyGoal) * 100));
    ctx.fillStyle = colors.textOnDark;
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${pct}%`, cx, cy);
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  focusBreakdownStatsEl.innerHTML = segments
    .map((seg, idx) => {
      const rightText = idx === 0 ? `${last7Min} min` : seg.displayVal;
      return `
        <div class="breakdown-row">
          <span class="breakdown-dot-wrap">
            <span class="legend-dot" style="background:${seg.color};"></span>
            <span>${escapeHtml(seg.label)}</span>
          </span>
          <strong>${escapeHtml(rightText)}</strong>
        </div>
      `;
    })
    .join("");
}

function renderCharts() {
  if (activeTab !== "overview") return;
  const colors = getThemeColors();
  renderCategoryChart(colors);
  renderTrendChart(colors);
  renderFocusBreakdownChart(colors);
}

// Workout timer (Bonus)
function formatTimer(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTimer(timerSeconds);
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    timerSeconds += 1;
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  timerSeconds = 0;
  updateTimerDisplay();
}

function applyTimerMinutes() {
  const mins = Math.max(1, Math.round(timerSeconds / 60));
  minutesInput.value = String(mins);
  formError.textContent = "";
  logSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderAll() {
  renderDashboardAlertsAndGuidance();
  renderCalendar();
  renderReminders();
  renderSchedule();
  renderHabits();
  renderHistory();
  renderCharts();
}

// Event listeners
navTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab, false));
});

bottomTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab, true));
});

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeValue, true));
});

if (editNameBtn) {
  editNameBtn.addEventListener("click", toggleNameEditRow);
}
if (saveNameBtn) {
  saveNameBtn.addEventListener("click", handleSaveName);
}
if (userNameInput) {
  userNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSaveName();
    }
  });
}

if (boostWeeklyBtn) {
  boostWeeklyBtn.addEventListener("click", handleGoalBoost);
}
if (quickStartTimerBtn) {
  quickStartTimerBtn.addEventListener("click", () => {
    switchTab("log-timer", false);
    startTimer();
    if (timerPanel) {
      timerPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

moveChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    if (chip.dataset.activity) {
      typeInput.value = chip.dataset.activity;
    }
    if (chip.dataset.minutes) {
      minutesInput.value = chip.dataset.minutes;
    }
    formError.textContent = "";
    switchTab("log-timer", false);
    logSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

saveGoalBtn.addEventListener("click", saveGoal);

jumpToFormBtn.addEventListener("click", () => {
  switchTab("log-timer", false);
  logSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

loadSampleBtn.addEventListener("click", loadSampleData);
clearDataBtn.addEventListener("click", resetAllAppData);

reminderForm.addEventListener("submit", handleReminderSubmit);
if (saveNotesBtn) {
  saveNotesBtn.addEventListener("click", saveQuickNotes);
}

activityForm.addEventListener("submit", handleFormSubmit);
cancelEditBtn.addEventListener("click", resetFormMode);

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.presetMin) {
      minutesInput.value = btn.dataset.presetMin;
    }
    if (btn.dataset.presetEnergy) {
      energyInput.value = btn.dataset.presetEnergy;
    }
    formError.textContent = "";
  });
});

programTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    if (tile.dataset.activity) {
      typeInput.value = tile.dataset.activity;
    }
    if (tile.dataset.minutes) {
      minutesInput.value = tile.dataset.minutes;
    }
    formError.textContent = "";
    switchTab("log-timer", false);
    logSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedDay = tab.dataset.day || "Sun";
    renderSchedule();
  });
});

searchInput.addEventListener("input", renderHistory);
categoryFilter.addEventListener("change", renderHistory);

dateRangeFilter.addEventListener("change", () => {
  customDateRangeBox.classList.toggle("hidden", dateRangeFilter.value !== "CUSTOM");
  renderHistory();
});

startDateFilter.addEventListener("change", renderHistory);
endDateFilter.addEventListener("change", renderHistory);

startTimerBtn.addEventListener("click", startTimer);
pauseTimerBtn.addEventListener("click", pauseTimer);
resetTimerBtn.addEventListener("click", resetTimer);
applyTimerBtn.addEventListener("click", applyTimerMinutes);

window.addEventListener("resize", () => {
  if (activeTab === "overview") {
    renderCharts();
  }
});

// Initialize app
loadState();
updateClockDisplay();
setInterval(updateClockDisplay, 60000);
updateTimerDisplay();
switchTab("overview", false);
renderAll();