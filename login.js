document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the form from submitting the traditional way
    event.preventDefault();

    // Here you would normally send the data to a server to verify credentials.
    // For this example, we will just simulate a successful login.
    console.log('Simulating successful login...');

    // Redirect to the admin page
    window.location.href = 'admin.html';
});