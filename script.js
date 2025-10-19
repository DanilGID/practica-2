class ProductGallery {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.product-slide');
        this.backgroundSlides = document.querySelectorAll('.background-slide');
        this.dots = document.querySelectorAll('.dot');
        this.totalSlides = this.slides.length;
        
        this.init();
    }
    
    init() {
        // Навигация по стрелкам
        document.querySelector('.gallery-prev').addEventListener('click', () => this.prevSlide());
        document.querySelector('.gallery-next').addEventListener('click', () => this.nextSlide());
        
        // Навигация по точкам
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Автопрокрутка
        this.startAutoSlide();
        
        // Остановка автопрокрутки при наведении
        document.querySelector('.gallery-container').addEventListener('mouseenter', () => {
            this.stopAutoSlide();
        });
        
        document.querySelector('.gallery-container').addEventListener('mouseleave', () => {
            this.startAutoSlide();
        });
        
        // Выбор цвета
        const colorOptions = document.querySelectorAll('.color-option');
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                colorOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
            });
        });
        
        // Выбор размера
        const sizeButtons = document.querySelectorAll('.size-btn');
        sizeButtons.forEach(button => {
            button.addEventListener('click', () => {
                sizeButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
        
        // Кнопка UPDATE
        document.querySelector('.update-btn').addEventListener('click', () => {
            const selectedColor = document.querySelector('.color-option.active').style.backgroundColor;
            const selectedSize = document.querySelector('.size-btn.active').textContent;
            
            alert(`Выбрано: Цвет ${this.rgbToHex(selectedColor)}, Размер ${selectedSize}`);
        });
    }
    
    showSlide(index) {
        // Скрыть все слайды
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.backgroundSlides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        
        // Показать текущий слайд
        this.slides[index].classList.add('active');
        this.backgroundSlides[index].classList.add('active');
        this.dots[index].classList.add('active');
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        let nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(nextIndex);
    }
    
    prevSlide() {
        let prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(prevIndex);
    }
    
    goToSlide(index) {
        this.showSlide(index);
    }
    
    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 4000); // Смена каждые 4 секунды
    }
    
    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
        }
    }
    
    rgbToHex(rgb) {
        // Конвертация RGB в HEX
        if (!rgb) return '#2F4F4F';
        
        const result = rgb.match(/\d+/g);
        if (!result) return '#2F4F4F';
        
        return '#' + result.map(x => {
            const hex = parseInt(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }
}

// Инициализация галереи при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new ProductGallery();
});
// Функциональность боковой панели
function initSidebar() {
    const sidebarBtns = document.querySelectorAll('.sidebar-btn');
    
    sidebarBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Добавляем анимацию нажатия
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            const title = this.getAttribute('title');
            console.log(`Нажата кнопка: ${title}`);
            
            // Здесь можно добавить конкретную логику для каждой кнопки
            switch(title) {
                case 'Поиск':
                    openSearch();
                    break;
                case 'Профиль':
                    openProfile();
                    break;
                case 'Корзина':
                    openCart();
                    break;
                case 'Избранное':
                    openWishlist();
                    break;
                case 'Настройки':
                    openSettings();
                    break;
            }
        });
    });
}

// Заглушки для функций
function openSearch() {
    alert('Открыть поиск');
}

function openProfile() {
    alert('Открыть профиль');
}

function openCart() {
    alert('Открыть корзину');
}

function openWishlist() {
    alert('Открыть избранное');
}

function openSettings() {
    alert('Открыть настройки');
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initSidebar();
});