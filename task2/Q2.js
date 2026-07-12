var firstName = prompt("Enter your first name");
var lastName = prompt("Enter your last name");
var age = prompt("Enter your age");

document.write(`
<h2>Welcome ${firstName} ${lastName}</h2>
<p>You are ${age} years old.</p>
`);