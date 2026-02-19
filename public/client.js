async function deleteFile() {
  const fileID = this.getAttribute('data-fileID');
  const filename = this.getAttribute('data-fileName');
  const subjectID = this.getAttribute('data-subjectID');
  const messageElement = document.getElementById('delete-msg');

  try {
    const response = await fetch(`/subjects/${subjectID}/delete/${fileID}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ filename }),
    });

    await response.json();

    if (response.status === 200) {
      this.parentElement.parentElement.remove();
      messageElement.textContent = 'File deleted successfully !';
    } else {
      messageElement.textContent = 'Failed to delete file !';
    }
  } catch (error) {
    console.error('Failed to delete file !');
    messageElement.textContent = 'Failed to delete file !';
  }
}

async function getExtraData() {
  const subjectID = this.getAttribute('data-subjectID');

  const response = await fetch(`/subjects/${subjectID}/getExtraData`, {
    method: 'GET',
  });
  if (response.status !== 200) {
    console.error('Failed to get extra data !');
    return;
  }
  const extraData = await response.json();
  const row = this.querySelectorAll('.extra-info');
  row[0].textContent = extraData.Courses;
  row[1].textContent = extraData.Seminars;
  row[2].textContent = extraData.Labors;
}

function filterByUserName() {
  const filterValue = this.value;
  console.log(filterValue);
  const rows = document.querySelectorAll('.rowsStudent');
  rows.forEach((row) => {
    const username = row.querySelector('.username').textContent;
    if (username.toLowerCase().includes(filterValue.toLowerCase())) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

async function addStudentToSubject() {
  const studentID = this.getAttribute('data-studentID');
  const subjectID = this.getAttribute('data-subjectID');
  const messageElement = document.getElementById('delete-msg');
  try {
    const response = await fetch(`/students/${subjectID}/add/${studentID}`, {
      method: 'POST',
    });

    await response.json();

    if (response.status === 200) {
      this.parentElement.parentElement.remove();
      messageElement.textContent = 'User added successfully !';
    } else {
      messageElement.textContent = 'Failed to add user !';
    }
  } catch (error) {
    console.error('Failed to add user !');
    messageElement.textContent = 'Failed to add user !';
  }
}

async function deleteUserFromSubject() {
  const studentID = this.getAttribute('data-studentID');
  const subjectID = this.getAttribute('data-subjectID');
  const messageElement = document.getElementById('delete-msg');
  try {
    const response = await fetch(`/students/${subjectID}/delete/${studentID}`, {
      method: 'DELETE',
    });

    await response.json();

    if (response.status === 200) {
      this.parentElement.parentElement.remove();
      messageElement.textContent = 'User deleted successfully !';
    } else {
      messageElement.textContent = 'Failed to delete user !';
    }
  } catch (error) {
    console.error('Failed to delete user !');
    messageElement.textContent = 'Failed to delete user !';
  }
}

window.onload = () => {
  const deleteButtons = document.querySelectorAll('.delete-button');
  deleteButtons.forEach((button) => {
    button.addEventListener('click', deleteFile);
  });

  const rows = document.querySelectorAll('.rows');
  rows.forEach((row) => {
    row.addEventListener('click', getExtraData);
  });

  const filter = document.getElementById('search');
  if (filter) {
    filter.onkeyup = filterByUserName;
  }

  const addButtons = document.querySelectorAll('.add-button');
  addButtons.forEach((button) => {
    button.addEventListener('click', addStudentToSubject);
  });

  const deleteButtons2 = document.querySelectorAll('.delete-button2');
  deleteButtons2.forEach((button) => {
    button.addEventListener('click', deleteUserFromSubject);
  });
};
