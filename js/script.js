/// Display a welcome message when the page loads
welcomeMessage();

function welcomeMessage() {
  /// prompt the user for their name
  let name = prompt("Please enter your name:");

  if (name != null) {
    /// set the welcome message
    document.getElementById("welcome-speech").innerHTML =
      "Hello" + name + ", welcome to Website!";
  }
}
/// Validate the contact form
function validateForm() {}
