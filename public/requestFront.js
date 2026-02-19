async function makeRequest() {
  const day = document.getElementById('requestday').value;
  const startTime = document.getElementById('requesthour').value;
  const subject = document.getElementById('requestsubject').value;
  const want = document.getElementById('requestwant').value;
  const msg = document.getElementById('delete-msg');

  const daySelect = document.getElementById('requestday');
  const hourSelect = document.getElementById('requesthour');
  const subjectSelect = document.getElementById('requestsubject');
  const wantSelect = document.getElementById('requestwant');

  const dayS = daySelect.options[daySelect.selectedIndex].text;
  const hourS = hourSelect.options[hourSelect.selectedIndex].text;
  const subjectS = subjectSelect.options[subjectSelect.selectedIndex].text;
  const wantS = wantSelect.options[wantSelect.selectedIndex].text;

  if (!dayS || !hourS || !subjectS || !wantS) {
    msg.textContent = 'Please fill all fields !';
    return;
  }

  try {
    const response = await fetch('/request/makeRequest', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ day, startTime, subject, want }),
    });

    const data = await response.json();

    if (response.status === 200) {
      const table = document.querySelector('table');
      const tbody = table.tBodies[0];
      const row = document.createElement('tr');

      const dayCell = document.createElement('td');
      dayCell.textContent = day;
      row.appendChild(dayCell);

      const hourCell = document.createElement('td');
      hourCell.textContent = startTime;
      row.appendChild(hourCell);

      const subjectCell = document.createElement('td');
      subjectCell.textContent = data.subjectName;
      row.appendChild(subjectCell);

      const wantCell = document.createElement('td');
      wantCell.textContent = want;
      row.appendChild(wantCell);

      const statusCell = document.createElement('td');
      const statusIcon = document.createElement('i');
      statusIcon.className = 'fa-solid fa-spinner fa-2xl';
      statusIcon.style.color = '#FFD43B';
      statusCell.appendChild(statusIcon);

      row.appendChild(statusCell);

      if (tbody.firstChild) {
        tbody.insertBefore(row, tbody.firstChild);
      } else {
        tbody.appendChild(row);
      }
      msg.textContent = 'Request made';
    } else {
      msg.textContent = 'Request failed';
      console.error('Request failed');
    }
  } catch (err) {
    msg.textContent = 'Request failed';
    console.error(err);
  }
}

async function handleRequest() {
  const requestID = this.getAttribute('data-requestid');
  const action = this.getAttribute('data-action');
  const want = this.getAttribute('data-want');
  const msg = document.getElementById('delete-msg');

  try {
    const response = await fetch('/request/handleRequest', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requestID, action, want }),
    });

    await response.json();

    if (response.status === 200) {
      this.parentElement.parentElement.remove();
      msg.textContent = 'Request handled';
    } else {
      console.error('Request failed');
      msg.textContent = 'Request failed';
    }
  } catch (err) {
    console.error(err);
    msg.textContent = 'Request failed';
  }
}

window.onload = () => {
  const request = document.getElementById('requestForm');
  if (request) {
    request.addEventListener('submit', (e) => {
      e.preventDefault();
      makeRequest();
    });
  }

  const acceptButtons = document.querySelectorAll('.accept');
  if (acceptButtons) {
    acceptButtons.forEach((button) => {
      button.addEventListener('click', handleRequest);
    });
  }

  const rejectButtons = document.querySelectorAll('.reject');

  if (rejectButtons) {
    rejectButtons.forEach((button) => {
      button.addEventListener('click', handleRequest);
    });
  }
};
