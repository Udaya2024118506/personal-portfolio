document.getElementById("contact-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const form = event.target;

    const formData = {
        name: form.elements["name"].value,
        email: form.elements["email"].value,
        message: form.elements["message"].value
    };

    try {
        const response = await fetch("http://localhost:5000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        alert(result.message);
        form.reset();

    } catch (error) {
        alert("Unable to send message. Please try again.");
        console.error(error);
    }
});