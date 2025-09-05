
// Initialize Awesome Notifications
const notifier = new AWN({
    position: "top-right" // Set position to top-right
});

async function signIn() {

    const user_DTO = {
        email: document.getElementById("emailS").value,
        password: document.getElementById("passwordS").value
    };

    const response = await fetch(
            "SignIn",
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
            notifier.success(json.message);
            window.location = "index.html";
        } else {

            if (json.message === "Unverified") {
                notifier.success(json.message);
                // Close signIn modal
                var loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                if (loginModal) {
                    loginModal.hide();
                }

                // Show verification modal
                var verificationModal = new bootstrap.Modal(document.getElementById('verificationModal'));
                verificationModal.show();
            } else {
                notifier.warning(json.message);
            }
        }

    } else {
        alert("Please try again later");
    }

}

async function  resetPassword() {


    const user_DTO = {
        email: document.getElementById("reset-password-email").value,
    };

    const response = await fetch(
            "PasswordReset",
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
            alert(json.content);
            // Close Forget Password modal
            var forgetpasswordmodel = bootstrap.Modal.getInstance(document.getElementById('forgetpasswordmodel'));
            if (forgetpasswordmodel) {
                forgetpasswordmodel.hide();
            }

            // Show New Password modal
            var newPasswordModel = new bootstrap.Modal(document.getElementById('newPasswordModel'));
            newPasswordModel.show();
        } else {
            notifier.warning("Error");
        }
    } else {
        alert("Please try again later");
    }

}

async function  saveNewPassword() {


    const user_DTO = {
        email: document.getElementById("reset-email").value,
        newPassword: document.getElementById("reset-password").value,
        newPassswordVerification: document.getElementById("reset-password-verification").value,
    };

    const response = await fetch(
            "SaveNewPassword",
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
            alert(json.content);
            // Close Forget Password modal
            var newPasswordModel = bootstrap.Modal.getInstance(document.getElementById('newPasswordModel'));
            if (newPasswordModel) {
                newPasswordModel.hide();
            }


        } else {
            notifier.warning("Error");
        }
    } else {
        alert("Please try again later");
    }

}



