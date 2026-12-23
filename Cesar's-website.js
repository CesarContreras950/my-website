const main = () => {
    console.log("App started!");

    const message = document.querySelector('#message');
    const charCount = document.querySelector('.char-count');
    const btn = document.querySelector('.submit-Button');

    if (!message || !charCount || !btn) {
        console.error("Couldn't find the message box, character counter or submit button!");
        return;
    }

    // Update the "0 / 200 characters" counter as the visitor types
    message.addEventListener('input', () => {
        charCount.textContent = `${message.value.length} / ${message.maxLength} characters`;
    });

    btn.addEventListener('click', (event) => {
        event.preventDefault(); // This stops the page from reloading!
        console.log("The button was successfully clicked!");
        console.log("Message:", message.value);
    });
};

// Call the function so it actually runs
main();
