// ==================== CARROSSEL FUNCTIONALITY ====================

let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');
const totalItems = items.length;

/**
 * Atualiza o carrossel para mostrar o item atual
 */
function showCarousel(index) {
    // Garante que o índice está dentro dos limites
    if (index >= totalItems) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = totalItems - 1;
    } else {
        currentIndex = index;
    }

    // Remove classe 'active' de todos os itens e indicadores
    items.forEach(item => item.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Adiciona classe 'active' ao item e indicador atual
    items[currentIndex].classList.add('active');
    indicators[currentIndex].classList.add('active');
}

/**
 * Move o carrossel para a próxima ou anterior posição
 * @param {number} direction - 1 para próximo, -1 para anterior
 */
function moveCarousel(direction) {
    showCarousel(currentIndex + direction);
}

/**
 * Vai para um item específico do carrossel
 * @param {number} index - Índice do item a exibir
 */
function currentCarousel(index) {
    showCarousel(index);
}

/**
 * Auto-scroll do carrossel a cada 5 segundos
 */
setInterval(() => {
    moveCarousel(1);
}, 5000);

// ==================== EFEITOS ADICIONAIS ====================

/**
 * Smooth scroll para links de navegação
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/**
 * Animação de entrada ao carregar a página
 */
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.carousel-section, .footer');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// ==================== CONTROLES DO TECLADO ====================

/**
 * Navegação do carrossel com as setas do teclado
 */
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        moveCarousel(-1);
    } else if (event.key === 'ArrowRight') {
        moveCarousel(1);
    }
});

// ==================== CONTROLE COM TOUCH (MOBILE) ====================

let startX = 0;
let endX = 0;

const carousel = document.querySelector('.carousel');

if (carousel) {
    carousel.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].screenX;
    }, false);

    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
}

/**
 * Detecta o gesto de deslize e move o carrossel
 */
function handleSwipe() {
    if (startX > endX + 50) {
        // Deslize para a esquerda - próximo item
        moveCarousel(1);
    } else if (startX < endX - 50) {
        // Deslize para a direita - item anterior
        moveCarousel(-1);
    }
}

// ==================== LOG DE INICIALIZAÇÃO ====================

console.log('✓ Página carregada com sucesso!');
console.log('✓ Carrossel ativo');
console.log('✓ Use as setas do teclado ou toque para navegar');
