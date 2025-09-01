// Данные о тортах с рандомными фото
const cakes = [
    {
        id: 1,
        name: "Нежность",
        description: "Нежный шоколадный бисквит с шоколадным кремом, украшенный свежими ягодами и шоколадной крошкой",
        price: "15 000 ₸",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Радуга",
        description: "Яркий многослойный торт с разноцветными кремами и кондитерскими украшениями. Идеален для детских праздников",
        price: "18 000 ₸",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Клубничный рай",
        description: "Воздушный бисквит с клубничным кремом, свежей клубникой и нежным сливочным кремом",
        price: "16 000 ₸",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Кофейный блюз",
        description: "Кофейный бисквит с кофейным кремом, украшенный кофейными зернами и шоколадом",
        price: "15 500 ₸",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Ванильная мечта",
        description: "Классический ванильный бисквит с ванильным кремом и нежными цветочными украшениями",
        price: "14 000 ₸",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop"
    }
];

// Функция для отображения каталога тортов
function displayCakes() {
    const catalogGrid = document.getElementById('catalogGrid');
    
    if (!catalogGrid) return;
    
    catalogGrid.innerHTML = '';
    
    cakes.forEach(cake => {
        const cakeCard = createCakeCard(cake);
        catalogGrid.appendChild(cakeCard);
    });
}

// Функция для создания карточки торта
function createCakeCard(cake) {
    const card = document.createElement('div');
    card.className = 'cake-card';
    

    
    card.innerHTML = `
        <div class="cake-image">
            <img src="${cake.image}" alt="${cake.name}" class="cake-photo">
        </div>
        <div class="cake-info">
            <h3 class="cake-name">${cake.name}</h3>
            <p class="cake-description">${cake.description}</p>
            <div class="cake-price">${cake.price}</div>
            <button class="btn btn-whatsapp" data-cake-name="${cake.name}">
                Заказать через WhatsApp
            </button>
        </div>
    `;
    
    // Добавляем обработчик события для кнопки WhatsApp
    const whatsappButton = card.querySelector('.btn-whatsapp');
    whatsappButton.addEventListener('click', function() {
        const cakeName = this.getAttribute('data-cake-name');
        orderCake(cakeName);
    });
    
    return card;
}

// Функция для заказа торта через WhatsApp
function orderCake(cakeName) {
    const phoneNumber = '+77712254541'; // Номер телефона кондитера
    const message = `Здравствуйте, хочу заказать торт "${cakeName}"`;
    
    // Формируем URL для WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    
    // Открываем WhatsApp в новой вкладке
    window.open(whatsappUrl, '_blank');
}

// Делаем функцию глобально доступной
window.orderCake = orderCake;

// Функция для плавной прокрутки к секциям
function smoothScrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Функция для добавления анимации при скролле
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за всеми секциями
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

// Функция для обработки навигации
function handleNavigation() {
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            smoothScrollToSection(targetId);
        });
    });
}

// Функция для добавления интерактивности кнопкам
function addButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Функция для мобильного меню
function handleMobileMenu() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Скролл вниз - скрываем header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Скролл вверх - показываем header
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Функция для добавления анимации загрузки
function addLoadingAnimation() {
    // Показываем анимацию загрузки
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <p>Загружаем вкусные торты...</p>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #ff9a9e, #fecfef);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s;
    `;
    
    const loaderContent = loader.querySelector('.loader-content');
    loaderContent.style.cssText = `
        text-align: center;
        color: white;
    `;
    
    const spinner = loader.querySelector('.loader-spinner');
    spinner.style.cssText = `
        width: 50px;
        height: 50px;
        border: 4px solid rgba(255,255,255,0.3);
        border-top: 4px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    `;
    
    // Добавляем CSS для анимации спиннера
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loader);
    
    // Скрываем лоадер через 2 секунды
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 2000);
}

// Основная функция инициализации
function init() {
    // Инициализируем все функции сразу
    displayCakes();
    handleNavigation();
    addButtonInteractions();
    handleMobileMenu();
    addScrollAnimations();
    
    // Добавляем плавную анимацию появления элементов
    const elements = document.querySelectorAll('.cake-card, .feature');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// Запускаем инициализацию после загрузки DOM
document.addEventListener('DOMContentLoaded', init);

// Добавляем обработчик для кнопки "Посмотреть каталог" в hero секции
document.addEventListener('DOMContentLoaded', () => {
    const heroButton = document.querySelector('.hero .btn-primary');
    if (heroButton) {
        heroButton.addEventListener('click', (e) => {
            e.preventDefault();
            smoothScrollToSection('catalog');
        });
    }
});

// Добавляем эффект hover для карточек тортов
document.addEventListener('DOMContentLoaded', () => {
    const cakeCards = document.querySelectorAll('.cake-card');
    
    cakeCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
