const gallery = document.querySelector(".gallery");
const filters = document.querySelector(".filters");
const login = document.querySelector(".login-link");
const editMode = document.querySelector(".edit-mode");
const editButton = document.querySelector(".edit-button");
const modalOverlay = document.querySelector(".modal-overlay");
const closeButtons = document.querySelectorAll(".close-button");
const modalGallery = document.querySelector(".modal-gallery");
const galleryView = document.querySelector(".gallery-view");
const formView = document.querySelector(".form-view");
const addPhotoButton = document.querySelector(".add-photo-button");
const backButton = document.querySelector(".back-button");
const categorySelect = document.getElementById("category");
const imgPhotoZone = document.querySelector(".img-photo-zone");
const fileInput = document.querySelector(".load-file");
const txtAddPhoto = document.querySelector(".txt-add-photo");
const iconPhoto = document.querySelector(".icon-photo");
const typePhoto = document.querySelector(".type-photo");
const titleInput = document.querySelector(".title-input");
const btnSubmit = document.querySelector(".btn-submit");
const addProjectForm = document.querySelector(".add-project-form");
const errorFile = document.querySelector(".error-file");
const errorForm = document.querySelector(".error-form");
const myProjects = document.querySelector(".myprojects");
const urlApi = "http://localhost:5678/api/";

// Fetch all works from the API and display them
async function getWorks() {
  const response = await fetch(urlApi + "works");
  const works = await response.json();
  works.forEach((work) => {
    displayWork(work);
  });
}

// Display a work in the gallery and in the modal, with its delete button
function displayWork(work) {
  const figureElement = createGalleryFigure(work);
  createThumbnail(work, figureElement);
}

// Create the work's figure in the gallery
function createGalleryFigure(work) {
  const figureElement = document.createElement("figure");
  figureElement.dataset.category = work.categoryId;
  const imageElement = document.createElement("img");
  imageElement.src = work.imageUrl;
  imageElement.alt = work.title;
  const captionElement = document.createElement("figcaption");
  captionElement.textContent = work.title;
  gallery.appendChild(figureElement);
  figureElement.appendChild(imageElement);
  figureElement.appendChild(captionElement);
  return figureElement;
}

// Create the work's thumbnail in the modal, with its delete button
function createThumbnail(work, figureElement) {
  const thumbnail = document.createElement("figure");
  thumbnail.classList.add("thumbnail");
  const thumbnailImage = document.createElement("img");
  thumbnailImage.src = work.imageUrl;
  thumbnailImage.alt = work.title;
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-button");
  deleteButton.dataset.id = work.id;
  const trashIcon = document.createElement("i");
  trashIcon.classList.add("fa-solid", "fa-trash-can");
  deleteButton.appendChild(trashIcon);
  modalGallery.appendChild(thumbnail);
  thumbnail.appendChild(thumbnailImage);
  thumbnail.appendChild(deleteButton);
  deleteButton.addEventListener("click", (event) => {
    event.preventDefault();
    deleteWork(work.id, figureElement, thumbnail);
  });
}

// Delete a work through the API, then remove it from the gallery and the modal
async function deleteWork(id, figureElement, thumbnail) {
  const removeProjects = await fetch(urlApi + "works/" + id, {
    method: "delete",
    headers: {
      Authorization: "Bearer " + sessionStorage.getItem("token"),
    },
  });
  // Remove the project from the page only if the API confirms the deletion
  if (removeProjects.ok) {
    figureElement.remove();
    thumbnail.remove();
  }
}

// Fetch categories from the API, then create the filter buttons and the select options
async function getCategories() {
  const response = await fetch(urlApi + "categories");
  const categories = await response.json();
  const buttonAll = document.createElement("button");
  buttonAll.textContent = "Tous";
  buttonAll.classList.add("filter-button", "active");
  filters.appendChild(buttonAll);
  buttonAll.addEventListener("click", () => {
    setActiveButton(buttonAll);
    showAllWorks();
  });
  categories.forEach((category) => {
    const buttonFilters = document.createElement("button");
    buttonFilters.textContent = category.name;
    buttonFilters.classList.add("filter-button");
    const optionSelect = document.createElement("option");
    optionSelect.textContent = category.name;
    optionSelect.value = category.id;
    filters.appendChild(buttonFilters);
    categorySelect.appendChild(optionSelect);
    buttonFilters.addEventListener("click", () => {
      setActiveButton(buttonFilters);
      filterWorks(category.id);
    });
  });
}

// Show all the works of the gallery
function showAllWorks() {
  const figures = document.querySelectorAll(".gallery figure");
  figures.forEach((figure) => {
    figure.style.display = "";
  });
}

// Show only the works of the selected category
function filterWorks(categoryId) {
  const figures = document.querySelectorAll(".gallery figure");
  figures.forEach((figure) => {
    if (Number(figure.dataset.category) === categoryId) {
      figure.style.display = "";
    } else {
      figure.style.display = "none";
    }
  });
}

// Highlight the clicked filter button
function setActiveButton(clickedButton) {
  const buttons = document.querySelectorAll(".filter-button");
  buttons.forEach((button) => {
    button.classList.remove("active");
  });
  clickedButton.classList.add("active");
}

// Show the edit mode elements when the user is logged in
function showEditMode() {
  login.textContent = "logout";
  editMode.classList.remove("hidden");
  filters.classList.add("hidden");
  myProjects.classList.add("space-edit-mode");
  editButton.classList.remove("hidden");
}

// Log out on click and reload the page
function setupLogout() {
  login.addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.removeItem("token");
    window.location.reload();
  });
}

// Open the modal when clicking on the edit button
function setupOpenModal() {
  editButton.addEventListener("click", () => {
    modalOverlay.classList.remove("hidden");
    showGalleryView();
  });
}

// Show the add form when clicking on "Ajouter une photo"
function setupAddPhotoButton() {
  addPhotoButton.addEventListener("click", () => {
    showFormView();
  });
}

// Show the gallery view of the modal and hide the form view
function showGalleryView() {
  formView.classList.add("hidden");
  galleryView.classList.remove("hidden");
}

// Show the form view of the modal and hide the gallery view
function showFormView() {
  formView.classList.remove("hidden");
  galleryView.classList.add("hidden");
}

// Hide the modal and reset the add form
function closeModal() {
  modalOverlay.classList.add("hidden");
  resetForm();
}

// Close the modal with the close buttons
function setupCloseButtons() {
  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });
}

// Close the modal when clicking outside of it
function setupCloseOutside() {
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });
}

// Go back to the gallery view and reset the form
function setupBackButton() {
  backButton.addEventListener("click", () => {
    showGalleryView();
    resetForm();
  });
}

// Update the submit button state when the title or the category changes
function setupFormChecks() {
  titleInput.addEventListener("input", checkForm);
  categorySelect.addEventListener("change", checkForm);
}

// Check the selected file and show its preview
function setupImageInput() {
  const allowedTypes = ["image/png", "image/jpeg"];

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) {
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      errorFile.textContent = "Image trop lourde (4 Mo max)";
      fileInput.value = "";
      return;
    }

    if (!allowedTypes.includes(file.type)) {
      errorFile.textContent = "Format non accepté (jpg,png)";
      fileInput.value = "";
      return;
    }

    errorFile.textContent = "";
    imgPhotoZone.src = URL.createObjectURL(file);
    imgPhotoZone.classList.remove("hidden");
    txtAddPhoto.classList.add("hidden");
    iconPhoto.classList.add("hidden");
    typePhoto.classList.add("hidden");
    checkForm();
  });
}

// Send the new work to the API and display it
function setupAddWorkForm() {
  addProjectForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("title", titleInput.value);
    formData.append("image", fileInput.files[0]);
    formData.append("category", categorySelect.value);
    const response = await fetch(urlApi + "works", {
      method: "POST",
      headers: { Authorization: "Bearer " + sessionStorage.getItem("token") },
      body: formData,
    });

    if (response.ok) {
      const newWork = await response.json();
      displayWork(newWork);
      showGalleryView();
      resetForm();
    } else {
      errorForm.textContent =
        "Erreur lors de l'ajout. Reconnectez-vous et réessayez.";
    }
  });
}

// Enable the submit button only if all fields are filled, and show a message if the form is incomplete
function checkForm() {
  if (
    titleInput.value !== "" &&
    fileInput.files.length !== 0 &&
    categorySelect.value !== ""
  ) {
    btnSubmit.disabled = false;
    errorForm.textContent = "";
  } else if (
    titleInput.value !== "" ||
    fileInput.files.length !== 0 ||
    categorySelect.value !== ""
  ) {
    errorForm.textContent =
      "Tous les champs sont obligatoires : photo, titre et catégorie.";
    btnSubmit.disabled = true;
  } else {
    btnSubmit.disabled = true;
    errorForm.textContent = "";
  }
}

// Reset the add form to its initial state (fields, photo preview, error messages, submit button)
function resetForm() {
  addProjectForm.reset();
  imgPhotoZone.classList.add("hidden");
  txtAddPhoto.classList.remove("hidden");
  iconPhoto.classList.remove("hidden");
  typePhoto.classList.remove("hidden");
  errorFile.textContent = "";
  errorForm.textContent = "";
  checkForm();
}

// Prepare everything for the edit mode when the user is logged in
function setupEditMode() {
  showEditMode();
  setupLogout();
  setupOpenModal();
  setupCloseButtons();
  setupCloseOutside();
  setupAddPhotoButton();
  setupBackButton();
  setupImageInput();
  setupFormChecks();
  setupAddWorkForm();
}

// App start
getWorks();
getCategories();

const token = sessionStorage.getItem("token");
if (token) {
  setupEditMode();
} else {
  login.textContent = "login";
}
