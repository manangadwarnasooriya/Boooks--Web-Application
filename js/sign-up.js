async function signUp() {
alert ("OK");
    const user_DTO = {
        email: document.getElementById("emailR").value,
        username: document.getElementById("usernameR").value,
        password: document.getElementById("passwordR").value,
        passwordc: document.getElementById("passwordcR").value
    };

    const response = await fetch(
            "SignUp",
            {
                method: "POST",
                body: JSON.stringify(user_DTO),
                headers: {
                    "Content-type": "application/json"
                }
            }
    );

    if (response.ok) {
        const json = await response.json();

        if (json.success) {
            notifier.success("Signup success.");

            // Close registration modal
            var registrationModal = bootstrap.Modal.getInstance(document.getElementById('registrationModal'));
            if (registrationModal) {
                registrationModal.hide();
            }

            // Show verification modal
            var verificationModal = new bootstrap.Modal(document.getElementById('verificationModal'));
            verificationModal.show();
        } else {
            notifier.warning(json.message);
        }

    } else {
        alert("Please try again later");
    }

}
