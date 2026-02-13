// ============================================
// PERSONALIZATION CONFIGURATION
// Измените эти значения для персонализации
// ============================================

const CONFIG = {
    // Имена (если хотите добавить персонализацию)
    // yourName: "Ваше имя",
    // herName: "Имя вашей девушки",
    
    // Сообщения можно изменить прямо в HTML файлах
    // desktop.html - окно с сообщением
    // surprises/surprise*.html - содержимое сюрпризов
};

// ============================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initPage();
});

function initPage() {
    // Добавляем эффект курсора на кнопки и папки
    addHoverEffects();
    
    // Добавляем звуковые эффекты (опционально)
    // addSoundEffects();
}

// ============================================
// ЭФФЕКТЫ НАВЕДЕНИЯ
// ============================================

function addHoverEffects() {
    // Эффект для кнопки PLAY TOGETHER
    const playButton = document.querySelector('.play-button');
    if (playButton) {
        playButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(4px) scale(1.05)';
        });
        
        playButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        playButton.addEventListener('click', function() {
            // Плавный переход
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                window.location.href = 'desktop.html';
            }, 200);
        });
    }
    
    // Эффект для папок
    const folders = document.querySelectorAll('.folder-item');
    folders.forEach((folder, index) => {
        folder.addEventListener('mouseenter', function() {
            // Добавляем эффект свечения
            this.style.filter = 'brightness(1.2) drop-shadow(0 0 10px rgba(255, 107, 157, 0.8))';
        });
        
        folder.addEventListener('mouseleave', function() {
            this.style.filter = 'none';
        });
        
        folder.addEventListener('click', function() {
            // Эффект клика
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// ============================================
// АНИМАЦИИ ПРИ ЗАГРУЗКЕ
// ============================================

function animateOnLoad() {
    // Анимация появления элементов
    const elements = document.querySelectorAll('.folder-item, .browser-window, .main-message');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s ease-in';
            el.style.opacity = '1';
        }, index * 100);
    });
}

// ============================================
// ПЕРЕХОДЫ МЕЖДУ СТРАНИЦАМИ
// ============================================

function smoothTransition(url) {
    // Создаем эффект затухания
    document.body.style.transition = 'opacity 0.3s ease-out';
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// ============================================
// ДОПОЛНИТЕЛЬНЫЕ ЭФФЕКТЫ
// ============================================

// Эффект частиц при клике (опционально)
function createClickParticles(event) {
    const colors = ['#ff6b9d', '#ff8c42', '#ffd93d', '#9b59b6'];
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = event.clientX + 'px';
        particle.style.top = event.clientY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = event.clientX;
        let y = event.clientY;
        let opacity = 1;
        
        function animate() {
            x += vx * 0.1;
            y += vy * 0.1;
            opacity -= 0.02;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }
        
        animate();
    }
}

// Добавляем эффект частиц к кнопке (опционально, можно включить)
// const playButton = document.querySelector('.play-button');
// if (playButton) {
//     playButton.addEventListener('click', createClickParticles);
// }

// ============================================
// УТИЛИТЫ
// ============================================

// Функция для добавления персонализированного текста
function personalizeText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = text;
    }
}

// Функция для замены текста в сообщении
function updateMessage(newText) {
    const messageContainer = document.querySelector('.message-text');
    if (messageContainer) {
        messageContainer.innerHTML = newText.split('\n').map(line => `<p>${line}</p>`).join('');
    }
}
