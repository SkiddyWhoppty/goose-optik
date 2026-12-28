document.getElementById("per_mail").addEventListener("change", function () {
	const emailInput = document.getElementById("email");
	emailInput.disabled = !this.checked;
	if (!this.checked) {
		emailInput.value = "";
	}
});

// Handle phone checkbox toggle
document.getElementById("per_telefon").addEventListener("change", function () {
	const phoneInput = document.getElementById("telefon");
	phoneInput.disabled = !this.checked;
	if (!this.checked) {
		phoneInput.value = "";
	}
});
