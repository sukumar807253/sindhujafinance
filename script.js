 document.getElementById('loanApplicationForm').addEventListener('submit', function (e) {
      e.preventDefault();

      if (!this.declaration.checked) {
        alert("Please agree to the declaration before submitting.");
        return;
      }

      alert("Application submitted successfully!\nThank you for applying.");
      this.reset();

      // Generate and set a new Form ID after reset
      document.getElementById('formId').value = getNextFormId();
    });

    // Function to get the next form ID from localStorage or start at 1001
    function getNextFormId() {
      let lastId = localStorage.getItem('lastFormId');
      if (!lastId) {
        lastId = 1000;
      }
      const nextId = parseInt(lastId) + 1;
      localStorage.setItem('lastFormId', nextId);
      return `FORM-${nextId}`;
    }

    function getNextFormId() {
    let lastId = localStorage.getItem('lastFormId'); 
    if (!lastId) lastId = 1000; // Start at 1000 first time
    const nextId = parseInt(lastId) + 1; // Increment
    localStorage.setItem('lastFormId', nextId); // Save for next time
    return `FORM-${nextId}`;
}

// Set ID when page loads
document.getElementById('formId').value = getNextFormId();

// Set today's date in YYYY-MM-DD format
document.getElementById('formDate').value = new Date().toISOString().split('T')[0];


  