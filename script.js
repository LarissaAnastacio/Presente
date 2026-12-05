// Funções para ampliar fotos no Modal ao clicar
function openModal(src, caption) {
    const modal = document.getElementById('mediaModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');

    modalImg.src = src;
    modalCaption.textContent = caption;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('mediaModal').style.display = 'none';
}
