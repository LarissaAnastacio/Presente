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

// Verificação automática de carregamento/codec do vídeo
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('videoRetrospectiva');
    const aviso = document.getElementById('videoAviso');

    if (video) {
        video.addEventListener('error', () => {
            aviso.style.display = 'block';
            aviso.textContent = 'Não foi possível carregar Retrospectiva.mp4. Verifique se o arquivo está na mesma pasta do index.html e no formato MP4 (H.264).';
        }, true);

        video.addEventListener('loadedmetadata', () => {
            if (video.videoWidth === 0) {
                aviso.style.display = 'block';
                aviso.textContent = 'O navegador reproduziu apenas o áudio porque o vídeo está em HEVC (H.265). Converta o arquivo para MP4 (H.264) para funcionar no Chrome, Edge e Safari.';
            }
        });
    }
});
