document.addEventListener('DOMContentLoaded', () => {
    const playSoundBtn = document.getElementById('playSound');
    const steppeSound = document.getElementById('steppeSound');
    const cards = document.querySelectorAll('.card');

    // Воспроизведение звука при клике на кнопку
    playSoundBtn.addEventListener('click', () => {
        steppeSound.play().catch(error => {
            console.error('Ошибка воспроизведения звука:', error);
        });
        playSoundBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            playSoundBtn.style.transform = 'scale(1)';
        }, 200);
    });

    // Интерактивность карточек
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const info = card.getAttribute('data-info');
            let message;
            switch (info) {
                case 'culture':
                    message = 'Казахская культура богата традициями: от юрты до национальной кухни, такой как бешбармак!';
                    break;
                case 'nature':
                    message = 'Бескрайние степи, озеро Балхаш и горы Алтая ждут исследователей!';
                    break;
                case 'history':
                    message = 'От кочевых племён до современной Астаны — история Казахстана вдохновляет!';
                    break;
            }
            alert(message);
            card.style.background = '#ff4500';
            setTimeout(() => {
                card.style.background = '#2f4f4f';
            }, 300);
        });
    });
});
