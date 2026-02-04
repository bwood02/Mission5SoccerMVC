/*
 * JQUERY BASICS
 * 
 * $ - The jQuery function used to select and manipulate HTML elements
 * 
 * SELECTORS:
 *   $('#id') - Select element by ID
 *   $('.class') - Select elements by class name
 * 
 * COMMON METHODS:
 *   .val() - Get or set input values
 *   .text() - Get or set text content
 *   .show() / .hide() - Show or hide elements
 *   .click() - Run code when element is clicked
 * 
 * $(document).ready() - Wait for page to load before running code
 */

$(document).ready(function () {

    // Define the hourly coaching rate as a constant
    const hourlyRate = 25;

    // Display the hourly rate (using .val() of the id="hourlyRate" element) in the readonly input field
    $('#hourlyRate').val('$' + hourlyRate.toFixed(2));

    // When the Calculate button is clicked, the calculateTotal() function runs
    $('#calculateBtn').click(function () {
        calculateTotal();
    });

    // Allow Enter key to trigger calculation
    // .keypress() detects when a key is pressed in the hours input field
    $('#hoursInput').keypress(function (e) {
        if (e.which === 13) { // 13 is the key code for Enter
            calculateTotal();
            return false; // Prevents form submission (default behavior)
        }
    });

    // Main calculation function
    function calculateTotal() {
        // Get the value from the hours input field
        // .val() retrieves what the user typed
        // parseFloat() converts the text string to a decimal number
        const hours = parseFloat($('#hoursInput').val());

        // Validate input - check if it's a valid positive number
        // isNaN() checks if the value is "Not a Number"
        if (isNaN(hours) || hours <= 0) {
            // Clear the total cost field if input is invalid
            $('#totalCost').val('');
            
            // Display error message
            // .text() sets the text content of the error message
            // .show() makes the hidden error message visible
            $('#errorMessage').text('Please enter a valid positive number of hours.').show();
            
            // Add Bootstrap's "is-invalid" class to show red border on input
            $('#hoursInput').addClass('is-invalid');
            
            // Exit the function early - don't calculate
            return;
        }

        // Clear error state if input is valid
        // .hide() makes the error message invisible
        $('#errorMessage').hide();
        
        // Remove the red error border from input
        $('#hoursInput').removeClass('is-invalid');

        // Calculate the total cost
        const total = hours * hourlyRate;
        
        // Display the calculated total in the readonly field
        // .toFixed(2) formats the number to 2 decimal places (e.g., 37.50)
        $('#totalCost').val('$' + total.toFixed(2));
    }
});