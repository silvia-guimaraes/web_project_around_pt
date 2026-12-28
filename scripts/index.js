const initialCards = [
  {
    name: "Vale de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },

  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },

  {
    name: "Montanhas Carecas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },

  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },

  {
    name: "Parque Nacional da Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },

  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

const profileEditButton = document.querySelector(".profile__edit-button");
const profileEditPopup = document.querySelector("#edit-popup");
const profileCloseEditButton = profileEditPopup.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileDescriptionInput = document.querySelector(
  ".popup__input_type_description",
);
const profileDescription = document.querySelector(".profile__description");
const profileNameInput = document.querySelector(".popup__input_type_name");
const profileForm = document.querySelector("#edit-profile-form");
const cardTemplate = document.querySelector("#card-template");
const cardList = document.querySelector(".cards__list");
const cardAddButton = document.querySelector("button.profile__add-button");
const cardAddPopup = document.querySelector("#new-card-popup");
const cardCloseAddButton = cardAddPopup.querySelector(".popup__close");
const cardForm = document.querySelector("#new-card-form");
const cardNameInput = cardForm.querySelector(".popup__input_type_card-name");
const cardLinkInput = cardForm.querySelector(".popup__input_type_url");
const cardImagePopup = document.querySelector("#image-popup");
const cardImagePopupCloseButton = cardImagePopup.querySelector(".popup__close");
const cardImagePopupImage = cardImagePopup.querySelector(".popup__image");
const cardImagePopupCaption = cardImagePopup.querySelector(".popup__caption");

function openModal(modal) {
  modal.classList.add("popup_is-opened");
}

function closeModal(modal) {
  modal.classList.remove("popup_is-opened");
}

function fillProfileForm() {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  fillProfileForm();
  openModal(profileEditPopup);
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileTitle.textContent = profileNameInput.value;
  profileDescription.textContent = profileDescriptionInput.value;
  closeModal(profileEditPopup);
}

profileEditButton.addEventListener("click", handleOpenEditModal);
profileCloseEditButton.addEventListener("click", () => {
  closeModal(profileEditPopup);
});
profileForm.addEventListener("submit", handleProfileFormSubmit);

function getCardElement(
  name = "Lugar sem nome",
  link = "./images/placeholder.jpg",
) {
  const cardElement = cardTemplate.content
    .querySelector(".card")
    .cloneNode(true);
  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");
  const cardLikeButton = cardElement.querySelector(".card__like-button");
  cardTitle.textContent = name;
  cardImage.src = link;
  cardImage.alt = name;
  cardLikeButton.addEventListener("click", () => {
    cardLikeButton.classList.toggle("card__like-button_is-active");
  });
  const cardDeleteButton = cardElement.querySelector(".card__delete-button");
  cardDeleteButton.addEventListener("click", () => {
    cardElement.remove();
  });
  cardImage.addEventListener("click", () => {
    cardImagePopupImage.src =link;
    cardImagePopupImage.alt = name;
    cardImagePopupCaption.textContent = name;
    openModal(cardImagePopup);
  });
  return cardElement;
}


function renderCard(name, link, cardsContainer) {
  const cardElement = getCardElement(name, link);
  cardsContainer.prepend(cardElement);
}

initialCards.forEach((card) => {
  renderCard(card.name, card.link, cardList);
});

cardAddButton.addEventListener("click", () => {
  openModal(cardAddPopup);
});

cardCloseAddButton.addEventListener("click", () => {
  closeModal(cardAddPopup);
});

cardImagePopupCloseButton.addEventListener("click", () => {
  closeModal(cardImagePopup);
});

function handleCardFormSubmit(evt) {
  evt.preventDefault();
  const cardName = cardNameInput.value;
  const cardLink = cardLinkInput.value;
  renderCard(cardName, cardLink, cardList);
  closeModal(cardAddPopup);
  cardForm.reset();
}

cardForm.addEventListener("submit", handleCardFormSubmit);
