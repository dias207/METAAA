function scrollToCatalog() {
    document.getElementById("catalog").scrollIntoView({
        behavior: "smooth"
    });
}

function openModal(title, price) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalPrice").textContent = price;
    document.getElementById("productModal").classList.add("active");
}

function closeModal() {
    document.getElementById("productModal").classList.remove("active");
}

function submitOrder(event) {
    event.preventDefault();
    document.getElementById("successPopup").classList.add("active");
    event.target.reset();
}

function closeSuccess() {
    document.getElementById("successPopup").classList.remove("active");
}