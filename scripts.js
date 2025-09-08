const daysContainer = document.getElementById("days");
const monthSelect = document.getElementById("month-select");
const yearSelect = document.getElementById("year-select");

let date = new Date();

function populateSelectors() {
  // Months
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  months.forEach((m, i) => {
    let opt = document.createElement("option");
    opt.value = i;
    opt.textContent = m;
    if (i === date.getMonth()) opt.selected = true;
    monthSelect.appendChild(opt);
  });

  // Years (1900 - 2100 for example)
  for (let y = 1900; y <= 2100; y++) {
    let opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    if (y === date.getFullYear()) opt.selected = true;
    yearSelect.appendChild(opt);
  }
}

function renderCalendar() {
  let year = parseInt(yearSelect.value);
  let month = parseInt(monthSelect.value);

  // Get first day and last date
  let firstDay = new Date(year, month, 1).getDay();
  let lastDate = new Date(year, month + 1, 0).getDate();

  // Clear old days
  daysContainer.innerHTML = "";

  // Empty slots before month starts
  for (let i = 0; i < firstDay; i++) {
    daysContainer.appendChild(document.createElement("div"));
  }

  // Fill days
  for (let d = 1; d <= lastDate; d++) {
    let div = document.createElement("div");
    div.textContent = d;
    div.classList.add("day");

    let today = new Date();
    if (
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      div.classList.add("today");
    }

    daysContainer.appendChild(div);
  }
}

// Event Listeners
monthSelect.addEventListener("change", renderCalendar);
yearSelect.addEventListener("change", renderCalendar);

// Init
populateSelectors();
renderCalendar();
