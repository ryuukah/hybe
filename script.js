
document.addEventListener("DOMContentLoaded", function () {

  const card = document.querySelector(".card");
  const inner = document.querySelector(".card__inner");

  if (!card || !inner) return;

  function flipCard() {

    inner.classList.toggle("is-flipped");

    card.setAttribute(
      "aria-pressed",
      inner.classList.contains("is-flipped")
    );

  }

  card.addEventListener("click", flipCard);

  card.addEventListener("keydown", function (event) {

    if (event.key === "Enter" || event.key === " ") {

      event.preventDefault();
      flipCard();

    }

  });

});
