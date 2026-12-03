const dialog = document.getElementById("detailsDialog");

const openButton = document.getElementById("openDialog");

const closeButton = document.getElementById("closeDialog");

openButton.addEventListener("click", function() {
  dialog.showModal();
});

closeButton.addEventListener("click", function() {
  dialog.close();
});