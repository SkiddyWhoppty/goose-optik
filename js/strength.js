const cards = document.querySelectorAll(".streangth-card");

cards.forEach((card) => {
	const plusIcon = card.querySelector(".plus");
	const minusIcon = card.querySelector(".minus");
	const cardText = card.querySelector(".card-text");

	plusIcon.addEventListener("click", function () {
		cardText.style.display = "block";
		setTimeout(() => {
			cardText.classList.add("visible");
		}, 0);

		plusIcon.style.display = "none";
		minusIcon.style.display = "inline-block";
	});

	minusIcon.addEventListener("click", function () {
		cardText.classList.remove("visible");

		setTimeout(() => {
			cardText.style.display = "none";

			minusIcon.style.display = "none";
			plusIcon.style.display = "inline-block";
		}, 0);
	});
});
