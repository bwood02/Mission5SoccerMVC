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
 *   .on() - Attach event handlers (click, keypress, etc.)
 * 
 * $(function() { ... }) - Wait for page to load before running code
 */

$(function () {

    // Define the hourly coaching rate as a constant
    const hourlyRate = 25;

    // Display the hourly rate (using .val() of the id="hourlyRate" element) in the readonly input field
    $('#hourlyRate').val('$' + hourlyRate.toFixed(2));

    // When Calculate button is clicked, the calculateTotal() function runs
    $('#calculateBtn').on('click', function () {
        calculateTotal();
    });

    // Allow Enter key to also run the calculateTotal() function
    // .on('keypress') detects when a key is pressed (event e) in the hours input field
    $('#hoursInput').on('keypress', function (e) {
        if (e.which === 13) { // 13 is the key code for Enter
            calculateTotal();
            return false; // Prevents form submission (default behavior)
        }
    });

    // Main calculation function
    function calculateTotal() {
        // Get the value from the hours input field
        const hours = parseFloat($('#hoursInput').val());

        // Validate input - check if it's a valid positive number
        if (isNaN(hours) || hours <= 0) {
            // Clear the total cost field if input is invalid
            $('#totalCost').val('');

            // Display error message (as text + show the message)
            $('#errorMessage').text('Please enter a valid positive number of hours.').show();

            // Add Bootstrap's "is-invalid" class to show red border on input
            $('#hoursInput').addClass('is-invalid');

            // Exit the function early - don't calculate
            return;
        }

        // Clear error state & remove red error border if input is valid (hide it)
        $('#errorMessage').hide();
        $('#hoursInput').removeClass('is-invalid');

        // Calculate the total cost
        const total = hours * hourlyRate;

        // Display the calculated total in the readonly field
        $('#totalCost').val('$' + total.toFixed(2));
    }
});