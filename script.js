let attendanceList = [];

function markAttendance() {
    const studentName = document.getElementById('studentName').value.trim();
    
    if (!studentName) {
        alert('Please enter a student name');
        return;
    }
    
    if (attendanceList.includes(studentName)) {
        alert('Student already marked present');
        return;
    }
    
    attendanceList.push(studentName);
    updateDisplay();
    document.getElementById('studentName').value = '';
}

function removeStudent(name) {
    attendanceList = attendanceList.filter(student => student !== name);
    updateDisplay();
}

function updateDisplay() {
    const listElement = document.getElementById('attendanceList');
    const countElement = document.getElementById('totalCount');
    
    listElement.innerHTML = '';
    
    attendanceList.forEach(student => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${student}</span>
            <button class="remove-btn" onclick="removeStudent('${student}')">Remove</button>
        `;
        listElement.appendChild(li);
    });
    
    countElement.textContent = attendanceList.length;
}

// Allow Enter key to mark attendance
document.getElementById('studentName').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        markAttendance();
    }
});