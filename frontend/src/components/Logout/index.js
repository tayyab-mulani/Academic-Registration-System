export function Logout() {
    // Remove token from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('firstName');
    localStorage.removeItem('userType');

    // Optionally, you could clear any user-related state here if needed
    // Redirect the user to the login page or home page
    window.location.href = '/'; // or '/' for home
}
