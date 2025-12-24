$(document).ready(function() {
    console.log("✅ jQuery подключен!");
    
    // 1. ВЫПАДАЮЩЕЕ МЕНЮ
    $('.nav-toggle').click(function() {
        $('.nav').slideToggle(300);
        $(this).toggleClass('active');
    });
    
    $('.nav-link').click(function() {
        if ($(window).width() <= 767) {
            $('.nav').slideUp(300);
            $('.nav-toggle').removeClass('active');
        }
    });
    
    // 2. ПЛАВНЫЙ СКРОЛЛ
    $('a[href^="#"]').on('click', function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 600);
        }
    });
    
    // 3. КНОПКА "НАВЕРХ"
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });
    
    $('#backToTop').click(function() {
        $('html, body').animate({scrollTop: 0}, 600);
    });
    
    // 4. ПОДСВЕТКА АКТИВНОГО ПУНКТА МЕНЮ
    $(window).scroll(function() {
        const scrollPos = $(document).scrollTop();
        
        $('.nav-link').each(function() {
            const currLink = $(this);
            const refElement = $(currLink.attr('href'));
            
            if (refElement.length && 
                refElement.position().top <= scrollPos + 100 &&
                refElement.position().top + refElement.height() > scrollPos) {
                
                $('.nav-link').removeClass('active');
                currLink.addClass('active');
            }
        });
    });
    
    // 5. ДИНАМИЧЕСКАЯ ЗАГРУЗКА ПОРТФОЛИО ИЗ JSON
    function loadPortfolioFromJSON() {
        $.getJSON('data/portfolio.json', function(data) {
            const portfolioGrid = $('.portfolio-grid');
            portfolioGrid.empty();
            
            $.each(data, function(index, project) {
                const card = $(`
                    <article class="portfolio-card">
                        <img src="${project.image}" alt="${project.title}" class="portfolio-img">
                        <div class="portfolio-content">
                            <h3 class="portfolio-title">${project.title}</h3>
                            <p class="portfolio-desc">${project.description}</p>
                            <a href="${project.link}" class="portfolio-link">Подробнее <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </article>
                `);
                portfolioGrid.append(card);
            });
            
            console.log("✅ Портфолио загружено из JSON!");
            
        }).fail(function() {
            console.log("❌ Ошибка загрузки portfolio.json");
        });
    }
    loadPortfolioFromJSON();
    
    // 6. МОДАЛЬНОЕ ОКНО
    $('#openModalBtn').click(function() {
        $('#contactModal, #modalOverlay').fadeIn(300);
    });
    
    $('.modal-close, #modalOverlay').click(function() {
        $('#contactModal, #modalOverlay').fadeOut(300);
        resetForm();
    });
    
    $(document).keydown(function(e) {
        if (e.key === 'Escape') {
            $('#contactModal, #modalOverlay').fadeOut(300);
            resetForm();
        }
    });
    
    $('.modal').click(function(e) {
        e.stopPropagation();
    });
    
    // 7. ВАЛИДАЦИЯ И СИМУЛЯЦИЯ AJAX
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function resetForm() {
        $('#contactForm')[0].reset();
        $('.error-message').text('');
        $('#formSuccess').hide();
    }
    
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        const name = $('#name').val().trim();
        if (name.length < 2) {
            $('#nameError').text('Имя должно содержать минимум 2 символа');
            isValid = false;
        } else {
            $('#nameError').text('');
        }
        
        const email = $('#email').val().trim();
        if (!email) {
            $('#emailError').text('Email обязателен');
            isValid = false;
        } else if (!validateEmail(email)) {
            $('#emailError').text('Введите корректный email');
            isValid = false;
        } else {
            $('#emailError').text('');
        }
        
        const message = $('#message').val().trim();
        if (message.length < 10) {
            $('#messageError').text('Сообщение должно содержать минимум 10 символов');
            isValid = false;
        } else {
            $('#messageError').text('');
        }
        
        if (isValid) {
            console.log('Отправка данных:', { name, email, message });
            
            const submitBtn = $(this).find('button[type="submit"]');
            const originalText = submitBtn.text();
            submitBtn.text('Отправка...').prop('disabled', true);
            
            setTimeout(function() {
                submitBtn.text(originalText).prop('disabled', false);
                $('#formSuccess').fadeIn();
                
                setTimeout(function() {
                    $('#formSuccess').fadeOut();
                    $('#contactModal, #modalOverlay').fadeOut(300);
                    resetForm();
                }, 3000);
                
            }, 1500);
        }
    });
    
        // 8. КАРУСЕЛЬ НАВЫКОВ
    function initSkillsCarousel() {
        const $carousel = $('.carousel-track');
        const $cards = $('.skill-card');
        const $nextBtn = $('.next-btn');
        const $prevBtn = $('.prev-btn');
        const $dotsContainer = $('.carousel-dots');
        
        // НАСТРОЙКИ: показываем 2 карточки за раз
        const cardsToShow = 2;
        let currentSlide = 0;
        let autoSlideInterval;
        
        // Рассчитываем количество слайдов
        const totalSlides = Math.ceil($cards.length / cardsToShow);
        
        // Создаем точки-индикаторы
        $dotsContainer.empty();
        for (let i = 0; i < totalSlides; i++) {
            $dotsContainer.append(`<div class="dot" data-slide="${i}"></div>`);
        }
        
        const $dots = $('.dot');
        
        // Функция обновления карусели
        function updateCarousel() {
            // Рассчитываем смещение
            const cardWidth = $cards.outerWidth(true);
            const translateX = -(currentSlide * cardsToShow * cardWidth);
            
            // Применяем трансформацию
            $carousel.css('transform', `translateX(${translateX}px)`);
            
            // Обновляем активную точку
            $dots.removeClass('active');
            $(`.dot[data-slide="${currentSlide}"]`).addClass('active');
            
            // Управляем кнопками
            $prevBtn.prop('disabled', currentSlide === 0);
            $nextBtn.prop('disabled', currentSlide === totalSlides - 1);
        }
        
        // Следующий слайд
        $nextBtn.click(function() {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateCarousel();
                resetAutoSlide();
            }
        });
        
        // Предыдущий слайд
        $prevBtn.click(function() {
            if (currentSlide > 0) {
                currentSlide--;
                updateCarousel();
                resetAutoSlide();
            }
        });
        
        // Клик по точке
        $dots.click(function() {
            currentSlide = $(this).data('slide');
            updateCarousel();
            resetAutoSlide();
        });
        
        // Автоматическая прокрутка
        function startAutoSlide() {
            autoSlideInterval = setInterval(function() {
                if (currentSlide < totalSlides - 1) {
                    currentSlide++;
                } else {
                    currentSlide = 0; // Возвращаемся к началу
                }
                updateCarousel();
            }, 4000); // Каждые 4 секунды
        }
        
        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }
        
        // Останавливаем автослайд при наведении
        $carousel.hover(
            function() { 
                clearInterval(autoSlideInterval); 
                $carousel.css('cursor', 'grab');
            },
            function() { 
                startAutoSlide(); 
                $carousel.css('cursor', 'default');
            }
        );
        
        // Drag-эффект (опционально)
        let isDragging = false;
        let startPos = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        
        $carousel.on('mousedown touchstart', function(e) {
            isDragging = true;
            startPos = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            $carousel.css('cursor', 'grabbing');
            clearInterval(autoSlideInterval);
        });
        
        $(document).on('mousemove touchmove', function(e) {
            if (!isDragging) return;
            e.preventDefault();
            const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            const diff = currentPosition - startPos;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0 && currentSlide > 0) {
                    currentSlide--;
                    updateCarousel();
                    resetAutoSlide();
                    isDragging = false;
                } else if (diff < 0 && currentSlide < totalSlides - 1) {
                    currentSlide++;
                    updateCarousel();
                    resetAutoSlide();
                    isDragging = false;
                }
            }
        });
        
        $(document).on('mouseup touchend', function() {
            if (isDragging) {
                isDragging = false;
                $carousel.css('cursor', 'grab');
                startAutoSlide();
            }
        });
        
        // Инициализация
        updateCarousel();
        startAutoSlide();
        
        console.log("✅ Карусель навыков инициализирована!");
        console.log(`Показываем ${cardsToShow} карточки из ${$cards.length}, всего ${totalSlides} слайдов`);
    }
    
    // Инициализируем карусель после загрузки страницы
    $(window).on('load', function() {
        initSkillsCarousel();
    });
});