window.addEventListener('DOMContentLoaded', function () {
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const monthYear = document.getElementById("month-year");
  const daysContainer = document.getElementById("days-container");

  let currentDate = new Date();
  const today = new Date();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function renderCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    // number of days in this month
    const firstDay = new Date(year, month, 0).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    console.log(firstDay);

    monthYear.textContent = `${months[month]} ${year}`;

    // clear container correctly
    daysContainer.innerHTML = '';



    //previous mont date
    const previousMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay; i > 0; i--) {
      const pervDayDiv = document.createElement("div");
      pervDayDiv.textContent = previousMonthLastDay - i + 1;
      pervDayDiv.classList.add('fade');
      daysContainer.appendChild(pervDayDiv);
    }

    // create day elements and append each INSIDE the loop
    for (let i = 1; i <= lastDay; i++) {
      const dayDiv = document.createElement("div");
      dayDiv.textContent = i;

      // highlight today
      if (
        i === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
      ) {
        dayDiv.classList.add('today');
      }

      // append the newly created element
      daysContainer.appendChild(dayDiv);
    }
    const nextMonthStartDay = 7 - new Date(year, month + 1, 0).getDay();
    const lastdayCheck = new Date(year, month + 1, 0).getDay();
    console.log(lastdayCheck);
    //next month date
    for (let i = 1; i <= nextMonthStartDay; i++) {
      const dayDiv = document.createElement('div');
      if (lastdayCheck == 0) {
        dayDiv = '';
      } else {
        dayDiv.textContent = i;
        dayDiv.classList.add('fade');
        daysContainer.appendChild(dayDiv);
      }
    }

  }

  prev.addEventListener('click', function () {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);  
  });

  next.addEventListener('click', function () {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });





  renderCalendar(currentDate);
});
