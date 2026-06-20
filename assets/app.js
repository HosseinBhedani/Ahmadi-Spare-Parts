// Auto-scroll slider functionality
(function () {
    const container = document.querySelector('.auto-scroll-slider');
    if (!container) return;
    const track = container.querySelector('.auto-scroll-track');
    if (!track) return;
    const prevBtn = container.querySelector('.auto-scroll-btn.prev');
    const nextBtn = container.querySelector('.auto-scroll-btn.next');

    // calculate one item width (including margin/gap)
    function getItemWidth() {
        const firstItem = track.querySelector('.col-lg-1');
        if (!firstItem) return Math.min(200, container.clientWidth / 4);
        const rect = firstItem.getBoundingClientRect();
        // include horizontal margin if any
        const style = window.getComputedStyle(firstItem);
        const marginLeft = parseFloat(style.marginLeft) || 0;
        const marginRight = parseFloat(style.marginRight) || 0;
        return rect.width + marginLeft + marginRight;
    }
    let scrollAmount = getItemWidth();
    const isRTL = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';

    function scrollByDir(delta) {
        track.scrollBy({ left: delta, behavior: 'smooth' });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? scrollAmount : -scrollAmount);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? -scrollAmount : scrollAmount);
        });
    }
})();

// Category Submenu Toggle Script
function toggleCategorySubmenu() {
    const submenu = document.getElementById('categorySubmenu');

    // Convert to dropdown style with JavaScript
    if (submenu.classList.contains('d-none')) {
        // Show as dropdown
        submenu.style.position = 'absolute';
        submenu.style.top = '17%';
        submenu.style.right = ' 7.5%';
        submenu.style.width = '50%';
        submenu.style.backgroundColor = 'white';
        submenu.style.border = '1px solid #e0e0e0';
        submenu.style.borderRadius = '8px';
        submenu.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        submenu.style.zIndex = '1000';
        submenu.style.padding = '20px';
        submenu.style.marginTop = '10px';
        submenu.style.transition = 'all 0.3s ease-in-out';
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        submenu.classList.remove('d-none');

        // Trigger animation
        setTimeout(() => {
            submenu.style.opacity = '1';
            submenu.style.transform = 'translateY(0)';
        }, 10);
    } else {
        // Hide dropdown
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
}

function toggleCategoryColumns(category) {
    // Remove active class from all items
    const allItems = document.querySelectorAll('.category-item');
    allItems.forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item
    event.target.closest('.category-item').classList.add('active');

    // Hide all columns first
    const allColumns = document.querySelectorAll('.category-column');
    allColumns.forEach(column => {
        column.classList.add('d-none');
        column.classList.remove('show');
    });

    // Show columns for selected category
    const column2 = document.getElementById('headersColumn2');
    const column3 = document.getElementById('headersColumn3');

    if (column2.classList.contains('d-none')) {
        // Show columns with animation
        setTimeout(() => {
            column2.classList.remove('d-none');
            column3.classList.remove('d-none');

            // Trigger animation
            setTimeout(() => {
                column2.classList.add('show');
                column3.classList.add('show');
            }, 10);
        }, 100);
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
    const submenu = document.getElementById('categorySubmenu');
    const categoryNav = document.querySelector('.Category-nav');

    if (!categoryNav.contains(event.target) && !submenu.contains(event.target)) {
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
});

// Make navigation position relative
document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.nav-box');
    if (nav) {
        nav.style.position = 'relative';
    }

    // Manage offcanvas interactions between #nav and #sparkSidebar
    const navOffcanvasEl = document.getElementById('nav');
    const sparkOffcanvasEl = document.getElementById('sparkSidebar');
    if (window.bootstrap && navOffcanvasEl && sparkOffcanvasEl) {
        const navOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(navOffcanvasEl);
        const sparkOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(sparkOffcanvasEl);

        // If spark opens, hide nav to avoid two offcanvas at once
        sparkOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { navOffcanvas.hide(); } catch (_) { }
        });

        // When spark closes, reopen nav
        sparkOffcanvasEl.addEventListener('hidden.bs.offcanvas', function () {
            try { navOffcanvas.show(); } catch (_) { }
        });

        // If nav opens while spark visible, hide spark
        navOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { sparkOffcanvas.hide(); } catch (_) { }
        });
    }
});

// Scroll to top button visibility
document.addEventListener('DOMContentLoaded', function () {
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (!scrollTopBtn) return;

    // Function to show/hide scroll button based on scroll position
    function toggleScrollButton() {
        // Get the height of the first section (nav + slider area)
        // Approximately 600-700px based on the layout
        const firstSectionHeight = 650;

        if (window.scrollY > firstSectionHeight) {
            // Show button with fade-in animation
            scrollTopBtn.style.display = 'flex';
            setTimeout(() => {
                scrollTopBtn.style.opacity = '1';
            }, 10);
        } else {
            // Hide button with fade-out animation
            scrollTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (scrollTopBtn.style.opacity === '0') {
                    scrollTopBtn.style.display = 'none';
                }
            }, 300);
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', toggleScrollButton);

    // Call once on page load to set initial state
    toggleScrollButton();
});

// Custom Price Range (pure div thumbs)
document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.price-track');
    const progress = document.getElementById('priceProgress');
    const thumbMin = document.getElementById('thumbMin');
    const thumbMax = document.getElementById('thumbMax');
    const leftLabel = document.getElementById('leftPriceLabel');
    const rightLabel = document.getElementById('rightPriceLabel');

    if (track && progress && thumbMin && thumbMax && leftLabel && rightLabel) {
        const PRICE_MIN = 3200000;
        const PRICE_MAX = 8000000;

        let a = 25; // percent for left thumb
        let b = 75; // percent for right thumb
        let active = null;

        const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
        const mapToPrice = (p) => Math.round(PRICE_MIN + (PRICE_MAX - PRICE_MIN) * (p / 100));
        const formatFa = (n) => n.toLocaleString('fa-IR');

        function render() {
            const left = Math.min(a, b);
            const right = Math.max(a, b);
            if (progress) {
                progress.style.left = left + '%';
                progress.style.width = (right - left) + '%';
            }
            if (thumbMin) { thumbMin.style.left = a + '%'; thumbMin.setAttribute('aria-valuenow', String(Math.round(a))); }
            if (thumbMax) { thumbMax.style.left = b + '%'; thumbMax.setAttribute('aria-valuenow', String(Math.round(b))); }

            // Reversed binding: left label shows RIGHT thumb, right label shows LEFT thumb
            if (leftLabel) leftLabel.textContent = `${formatFa(mapToPrice(b))} تومان`;
            if (rightLabel) rightLabel.textContent = `${formatFa(mapToPrice(a))} تومان`;
        }

        function onPointerMove(e) {
            if (!active || !track) return;
            const rect = track.getBoundingClientRect();
            const clientX = e.clientX ?? (e.touches && e.touches[0] && e.touches[0].clientX);
            if (clientX == null) return;
            let percent = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
            if (active === 'min') {
                // keep left thumb from crossing right
                a = Math.min(percent, b);
            } else {
                // keep right thumb from crossing left
                b = Math.max(percent, a);
            }
            render();
        }

        function startDrag(which) {
            active = which;
            document.addEventListener('pointermove', onPointerMove);
            document.addEventListener('pointerup', stopDrag);
            document.addEventListener('touchmove', onPointerMove, { passive: true });
            document.addEventListener('touchend', stopDrag, { passive: true });
        }

        function stopDrag() {
            active = null;
            document.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerup', stopDrag);
            document.removeEventListener('touchmove', onPointerMove);
            document.removeEventListener('touchend', stopDrag);
        }

        // drag events for thumbs
        if (thumbMin) {
            thumbMin.addEventListener('pointerdown', () => startDrag('min'));
            thumbMin.addEventListener('touchstart', () => startDrag('min'), { passive: true });
            thumbMin.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') { a = clamp(a - 1, 0, b); render(); }
                if (e.key === 'ArrowRight') { a = clamp(a + 1, 0, b); render(); }
            });
        }
        if (thumbMax) {
            thumbMax.addEventListener('pointerdown', () => startDrag('max'));
            thumbMax.addEventListener('touchstart', () => startDrag('max'), { passive: true });
            thumbMax.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') { b = clamp(b - 1, a, 100); render(); }
                if (e.key === 'ArrowRight') { b = clamp(b + 1, a, 100); render(); }
            });
        }

        // click on track moves nearest thumb
        if (track) {
            track.addEventListener('click', (e) => {
                const rect = track.getBoundingClientRect();
                let percent = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
                if (Math.abs(percent - a) <= Math.abs(percent - b)) {
                    a = Math.min(percent, b);
                } else {
                    b = Math.max(percent, a);
                }
                render();
            });
        }

        render();
    }
});

// Sort Offcanvas Functionality
document.addEventListener('DOMContentLoaded', function () {
    const sortOffcanvas = document.getElementById('sortOffcanvas');
    const sortOptions = document.querySelectorAll('.sort-option');
    const sortMobileBox = document.querySelector('.sort-mobile-box');

    if (sortOffcanvas && sortOptions.length > 0 && sortMobileBox) {
        // Handle sort option selection
        sortOptions.forEach(option => {
            option.addEventListener('click', function () {
                // Remove active class from all options
                sortOptions.forEach(opt => opt.classList.remove('active'));

                // Add active class to clicked option
                this.classList.add('active');

                // Get the sort type
                const sortType = this.getAttribute('data-sort');

                // Update the button text based on selection
                const buttonText = this.querySelector('span').textContent;
                const buttonSpan = sortMobileBox.querySelector('.sort-mobile-buttons');
                buttonSpan.textContent = buttonText;

                // Close the offcanvas
                const offcanvas = bootstrap.Offcanvas.getInstance(sortOffcanvas);
                if (offcanvas) {
                    offcanvas.hide();
                }

                // Here you can add your sorting logic
                console.log('Sort by:', sortType);

                // Example: You can call a function to sort products
                // sortProducts(sortType);
            });
        });
    }
});

// Filter Offcanvas Functionality - Mobile (separate IDs to avoid conflicts)
document.addEventListener('DOMContentLoaded', function () {
    const priceTrackMobile = document.getElementById('priceTrackMobile');
    const priceProgressMobile = document.getElementById('priceProgressMobile');
    const leftPriceLabelMobile = document.getElementById('leftPriceLabelMobile');
    const rightPriceLabelMobile = document.getElementById('rightPriceLabelMobile');
    const thumbMinMobile = document.getElementById('thumbMinMobile');
    const thumbMaxMobile = document.getElementById('thumbMaxMobile');

    if (priceTrackMobile && priceProgressMobile && leftPriceLabelMobile && rightPriceLabelMobile && thumbMinMobile && thumbMaxMobile) {
        const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
        const PRICE_MIN = 3200000;
        const PRICE_MAX = 8000000;
        const toPrice = (p) => Math.round(PRICE_MIN + (PRICE_MAX - PRICE_MIN) * (p / 100));
        const formatFa = (n) => n.toLocaleString('fa-IR');

        let a = 32; // left percent
        let b = 80; // right percent
        let active = null;

        function renderMobile() {
            const left = Math.min(a, b);
            const right = Math.max(a, b);
            priceProgressMobile.style.left = left + '%';
            priceProgressMobile.style.width = (right - left) + '%';
            thumbMinMobile.style.left = a + '%';
            thumbMaxMobile.style.left = b + '%';
            leftPriceLabelMobile.textContent = `${formatFa(toPrice(b))} تومان`;
            rightPriceLabelMobile.textContent = `${formatFa(toPrice(a))} تومان`;
        }

        function onMove(e) {
            const rect = priceTrackMobile.getBoundingClientRect();
            const clientX = e.clientX ?? (e.touches && e.touches[0] && e.touches[0].clientX);
            if (clientX == null) return;
            const percent = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
            if (active === 'min') a = Math.min(percent, b);
            if (active === 'max') b = Math.max(percent, a);
            renderMobile();
        }

        function start(which) {
            active = which;
            document.addEventListener('pointermove', onMove);
            document.addEventListener('pointerup', stop);
            document.addEventListener('touchmove', onMove, { passive: true });
            document.addEventListener('touchend', stop, { passive: true });
        }
        function stop() {
            active = null;
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerup', stop);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', stop);
        }

        thumbMinMobile.addEventListener('pointerdown', () => start('min'));
        thumbMinMobile.addEventListener('touchstart', () => start('min'), { passive: true });
        thumbMaxMobile.addEventListener('pointerdown', () => start('max'));
        thumbMaxMobile.addEventListener('touchstart', () => start('max'), { passive: true });

        priceTrackMobile.addEventListener('click', (e) => {
            const rect = priceTrackMobile.getBoundingClientRect();
            const percent = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
            if (Math.abs(percent - a) <= Math.abs(percent - b)) a = Math.min(percent, b); else b = Math.max(percent, a);
            renderMobile();
        });

        renderMobile();
    }
});

// Mobile-friendly toggle for available-only switch (independent)
document.addEventListener('DOMContentLoaded', function () {
    const wrap = document.getElementById('availableWrap');
    const chip = document.getElementById('availableChip');
    if (chip) {
        chip.addEventListener('click', function () {
            const isOn = this.getAttribute('aria-checked') === 'true';
            this.setAttribute('aria-checked', String(!isOn));
        });
    }
});

// Shopping cart quantity controls - REMOVED DUPLICATE (now handled by modal controls section below)

// Function to convert English numbers to Persian (deprecated - use the newer function below)
function toPersianNumbersOld(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/[0-9]/g, function (w) {
        return persianNumbers[parseInt(w)];
    });
}

// Function to convert Persian numbers to English (deprecated - use the newer function below)
function toEnglishNumbersOld(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/[۰-۹]/g, function (w) {
        return persianNumbers.indexOf(w).toString();
    });
}

// Function to handle order confirmation
function confirmOrder() {
    // Get quantities for both products (convert Persian to English first)
    const quantityDisplay1 = document.getElementById('quantity-display-1');
    const quantityDisplay2 = document.getElementById('quantity-display-2');

    if (!quantityDisplay1 || !quantityDisplay2) return;

    const englishText1 = fromPersianNumbers(quantityDisplay1.textContent);
    const englishText2 = fromPersianNumbers(quantityDisplay2.textContent);
    const quantity1 = parseInt(englishText1) || 0;
    const quantity2 = parseInt(englishText2) || 0;

    // Calculate total quantity
    const totalQuantity = quantity1 + quantity2;

    // Convert to Persian numbers
    const persianTotalQuantity = toPersianNumbers(totalQuantity);

    // Create URL parameters
    const urlParams = new URLSearchParams();
    urlParams.append('total_quantity', persianTotalQuantity);

    // Create the new URL
    const currentUrl = window.location.origin + window.location.pathname;
    const newUrl = currentUrl + '?' + urlParams.toString();

    // Update the URL
    window.history.pushState({}, '', newUrl);

    // Log to console for debugging
    console.log('Order confirmed:', {
        product1: quantity1,
        product2: quantity2,
        total: totalQuantity,
        persianTotal: persianTotalQuantity,
        url: newUrl
    });
}

// Mobile profile offcanvas functionality
document.addEventListener('DOMContentLoaded', function () {
    const trigger = document.querySelector('.Open-profile-button');
    const offcanvasEl = document.getElementById('profileOffcanvas');
    if (trigger && offcanvasEl && window.bootstrap) {
        const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
        trigger.addEventListener('click', function (e) {
            // only on small screens as requested
            if (window.matchMedia('(max-width: 500px)').matches) {
                e.preventDefault();
                offcanvas.show();
            }
        });
    }
});

// Login form validation functionality
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById("loginForm");
    const input = document.getElementById("userInput");
    const errorMsg = document.getElementById("errorMsg");

    if (form && input && errorMsg) {
        // هنگام تایپ
        input.addEventListener("input", () => {
            const value = input.value.trim();

            // اگر کاربر چیزی تایپ کرد و عدد بود
            if (value.length > 0 && /^\d+$/.test(value)) {
                errorMsg.style.display = "block"; // پیام را نشان بده

                if (value.length === 11) {
                    // درست وارد کرده
                    input.classList.remove("input-error");
                    input.classList.add("input-success");
                    errorMsg.style.display = "none"; // پیام را مخفی کن
                } else {
                    // هنوز کامل نشده
                    input.classList.add("input-error");
                    input.classList.remove("input-success");
                }
            } else if (value.length === 0) {
                // وقتی خالی شد
                errorMsg.style.display = "none";
                input.classList.remove("input-error", "input-success");
            } else {
                // اگر غیر عددی وارد کرد
                input.classList.add("input-error");
                input.classList.remove("input-success");
                errorMsg.style.display = "block";
            }
        });

        // جلوگیری از ارسال فرم
        form.addEventListener("submit", (e) => e.preventDefault());
    }
});

// Password visibility toggle functionality
document.addEventListener('DOMContentLoaded', function () {
    const passwordInputs = document.querySelectorAll('.password-input');
    const eyeIcons = document.querySelectorAll('.eye-password-icon i');
    
    // Loop through all password inputs and their respective eye icons
    passwordInputs.forEach(function(passwordInput, index) {
        const eyeIcon = eyeIcons[index];
        
        if (passwordInput && eyeIcon) {
            eyeIcon.addEventListener('click', function () {
                // Toggle password visibility
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    eyeIcon.classList.remove('bi-eye');
                    eyeIcon.classList.add('bi-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    eyeIcon.classList.remove('bi-eye-slash');
                    eyeIcon.classList.add('bi-eye');
                }
            });
            
            // Add cursor pointer style to eye icon
            eyeIcon.style.cursor = 'pointer';
        }
    });
});

// Remove box functionality for bi-x-circle icons
document.addEventListener('DOMContentLoaded', function () {
    const xCircleIcons = document.querySelectorAll('.bi-x-circle');
    
    xCircleIcons.forEach(function (icon) {
        icon.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Find the closest parent div that contains the entire product box
            // This will find divs with id starting with "favorite-item" or similar container divs
            let parentBox = icon.closest('div[id^="favorite"]') || 
                        icon.closest('div.bg-light') || 
                        icon.closest('div.mt-3');
            
            if (parentBox) {
                // Add fade out animation
                parentBox.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out, max-height 0.3s ease-out';
                parentBox.style.opacity = '0';
                parentBox.style.transform = 'translateX(20px)';
                parentBox.style.maxHeight = parentBox.scrollHeight + 'px';
                
                // Remove element after animation completes
                setTimeout(function () {
                    parentBox.remove();
                }, 300);
            }
        });
        
        // Add cursor pointer style to indicate it's clickable
        icon.style.cursor = 'pointer';
    });
});

// Additional page-specific functionality can be added here as needed
// This consolidated file contains all the common JavaScript functionality
// used across the spare parts website

window.addEventListener("load", function () {
    const timerBtn = document.getElementById("timerBtn");
    if (!timerBtn) return;

    let countdown;
    let timeLeft = 120; // زمان کل به ثانیه
    let active = true;

    function formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function startTimer() {
        active = true;
        timeLeft = 120;
        timerBtn.classList.add("bg-white", "text-secondary");
        timerBtn.textContent = formatTime(timeLeft);

        countdown = setInterval(() => {
            timeLeft--;
            timerBtn.textContent = formatTime(timeLeft);

            if (timeLeft <= 0) {
                clearInterval(countdown);
                timerBtn.classList.remove("text-secondary");
                timerBtn.textContent = "ارسال کد";
                active = false;
            }
        }, 1000);
    }

    // اجرای تایمر هنگام لود صفحه
    startTimer();

    // وقتی کاربر بعد از اتمام تایمر روی دکمه کلیک کند
    timerBtn.addEventListener("click", () => {
        if (!active) startTimer();
    });
});













(function () {
    const container = document.querySelector('.auto-scroll-slider');
    if (!container) return;
    const track = container.querySelector('.auto-scroll-track');
    if (!track) return;
    const prevBtn = container.querySelector('.auto-scroll-btn.prev');
    const nextBtn = container.querySelector('.auto-scroll-btn.next');
    // calculate one item width (including margin/gap)
    function getItemWidth() {
        const firstItem = track.querySelector('.col-lg-1');
        if (!firstItem) return Math.min(200, container.clientWidth / 4);
        const rect = firstItem.getBoundingClientRect();
        // include horizontal margin if any
        const style = window.getComputedStyle(firstItem);
        const marginLeft = parseFloat(style.marginLeft) || 0;
        const marginRight = parseFloat(style.marginRight) || 0;
        return rect.width + marginLeft + marginRight;
    }
    let scrollAmount = getItemWidth();
    const isRTL = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';

    function scrollByDir(delta) {
        track.scrollBy({ left: delta, behavior: 'smooth' });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? scrollAmount : -scrollAmount);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? -scrollAmount : scrollAmount);
        });
    }
})();

// Category Submenu Toggle Script
function toggleCategorySubmenu() {
    const submenu = document.getElementById('categorySubmenu');

    // Convert to dropdown style with JavaScript
    if (submenu.classList.contains('d-none')) {
        // Show as dropdown
        submenu.style.position = 'absolute';
        submenu.style.top = '17%';
        submenu.style.right = ' 7.5%';
        submenu.style.width = '50%';
        submenu.style.backgroundColor = 'white';
        submenu.style.border = '1px solid #e0e0e0';
        submenu.style.borderRadius = '8px';
        submenu.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        submenu.style.zIndex = '1000';
        submenu.style.padding = '20px';
        submenu.style.marginTop = '10px';
        submenu.style.transition = 'all 0.3s ease-in-out';
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        submenu.classList.remove('d-none');

        // Trigger animation
        setTimeout(() => {
            submenu.style.opacity = '1';
            submenu.style.transform = 'translateY(0)';
        }, 10);
    } else {
        // Hide dropdown
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
}

function toggleCategoryColumns(category) {
    // Remove active class from all items
    const allItems = document.querySelectorAll('.category-item');
    allItems.forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item
    event.target.closest('.category-item').classList.add('active');

    // Hide all columns first
    const allColumns = document.querySelectorAll('.category-column');
    allColumns.forEach(column => {
        column.classList.add('d-none');
        column.classList.remove('show');
    });

    // Show columns for selected category
    const column2 = document.getElementById('headersColumn2');
    const column3 = document.getElementById('headersColumn3');

    if (column2.classList.contains('d-none')) {
        // Show columns with animation
        setTimeout(() => {
            column2.classList.remove('d-none');
            column3.classList.remove('d-none');

            // Trigger animation
            setTimeout(() => {
                column2.classList.add('show');
                column3.classList.add('show');
            }, 10);
        }, 100);
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
    const submenu = document.getElementById('categorySubmenu');
    const categoryNav = document.querySelector('.Category-nav');

    if (!categoryNav.contains(event.target) && !submenu.contains(event.target)) {
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
});

// Make navigation position relative
document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.nav-box');
    if (nav) nav.style.position = 'relative';

    // Manage offcanvas interactions between #nav and #sparkSidebar
    const navOffcanvasEl = document.getElementById('nav');
    const sparkOffcanvasEl = document.getElementById('sparkSidebar');
    if (window.bootstrap && navOffcanvasEl && sparkOffcanvasEl) {
        const navOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(navOffcanvasEl);
        const sparkOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(sparkOffcanvasEl);

        // If spark opens, hide nav to avoid two offcanvas at once
        sparkOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { navOffcanvas.hide(); } catch (_) { }
        });

        // When spark closes, reopen nav
        sparkOffcanvasEl.addEventListener('hidden.bs.offcanvas', function () {
            try { navOffcanvas.show(); } catch (_) { }
        });

        // If nav opens while spark visible, hide spark
        navOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { sparkOffcanvas.hide(); } catch (_) { }
        });
    }
});

// Scroll to top button visibility
document.addEventListener('DOMContentLoaded', function () {
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (!scrollTopBtn) return;

    // Function to show/hide scroll button based on scroll position
    function toggleScrollButton() {
        // Get the height of the first section (nav + slider area)
        // Approximately 600-700px based on the layout
        const firstSectionHeight = 650;

        if (window.scrollY > firstSectionHeight) {
            // Show button with fade-in animation
            scrollTopBtn.style.display = 'flex';
            setTimeout(() => {
                scrollTopBtn.style.opacity = '1';
            }, 10);
        } else {
            // Hide button with fade-out animation
            scrollTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (scrollTopBtn.style.opacity === '0') {
                    scrollTopBtn.style.display = 'none';
                }
            }, 300);
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', toggleScrollButton);

    // Call once on page load to set initial state
    toggleScrollButton();
});

// Image gallery functionality - make small images clickable to display in main image
document.addEventListener('DOMContentLoaded', function () {
    // Get the main image container and image
    const mainImageContainer = document.querySelector('.img-parend-gas-valve');
    if (!mainImageContainer) return;
    const mainImage = mainImageContainer.querySelector('img');

    // Get all small image containers
    const smallImageContainers = document.querySelectorAll('.img-item-product-gas-valve');

    // Add click event listeners to each small image container
    smallImageContainers.forEach(function (container) {
        container.style.cursor = 'pointer'; // Add pointer cursor to indicate clickability

        container.addEventListener('click', function () {
            // Get the image source from the clicked container
            const clickedImage = container.querySelector('img');
            const newImageSrc = clickedImage.src;

            // Update the main image source while keeping it within the container bounds
            mainImage.src = newImageSrc;

            // Ensure the image stays within the container bounds
            mainImage.style.maxWidth = '100%';
            mainImage.style.maxHeight = '100%';
            mainImage.style.width = 'auto';
            mainImage.style.height = 'auto';
            mainImage.style.objectFit = 'contain';

            // Add a subtle animation effect
            mainImage.style.opacity = '0.7';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 150);
        });
    });
});

// Quantity Counter with Persian Numbers (deprecated - use the newer function below)
function toPersianNumbersOld2(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/[0-9]/g, function (w) {
        return persianNumbers[+w];
    });
}

function toEnglishNumbersOld2(str) {
    const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/[۰-۹]/g, function (w) {
        return englishNumbers[persianNumbers.indexOf(w)];
    });
}

// Initialize quantity counter for main product on single gas valve page
(function() {
    const quantityDisplay = document.getElementById('quantity-display');
    const plusBtn = document.getElementById('quantity-plus');
    const minusBtn = document.getElementById('quantity-minus');

    // Only initialize if these elements exist
    if (!quantityDisplay || !plusBtn || !minusBtn) return;

    // Helper function to get current quantity
    function getCurrentQuantity() {
        const englishText = fromPersianNumbers(quantityDisplay.textContent);
        return parseInt(englishText) || 1;
    }

    // Helper function to update quantity display
    function updateQuantity(newQuantity) {
        quantityDisplay.textContent = toPersianNumbers(newQuantity);
    }

    // Plus button event listener
    plusBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const currentQuantity = getCurrentQuantity();
        const newQuantity = currentQuantity + 1;
        updateQuantity(newQuantity);
    });

    // Minus button event listener
    minusBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const currentQuantity = getCurrentQuantity();
        if (currentQuantity > 1) {
            const newQuantity = currentQuantity - 1;
            updateQuantity(newQuantity);
        }
    });

    // Initialize display if not already set
    if (quantityDisplay.textContent === '۱' || !quantityDisplay.textContent) {
        updateQuantity(1);
    }
})();

// Suggestion Box JavaScript Functions (deprecated - use the newer functions below)
function increaseQuantityOld(productId) {
    const quantityElement = document.getElementById(productId.replace('product', 'quantity'));
    let currentQuantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = (currentQuantity + 1).toString();
}

function decreaseQuantityOld(productId) {
    const quantityElement = document.getElementById(productId.replace('product', 'quantity'));
    let currentQuantity = parseInt(quantityElement.textContent);
    if (currentQuantity > 1) {
        quantityElement.textContent = (currentQuantity - 1).toString();
    }
}

function addToCartOld(productId) {
    const quantityElement = document.getElementById(productId.replace('product', 'quantity'));
    const quantity = parseInt(quantityElement.textContent);

    // Show success message
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="bi bi-check me-1"></i>افزوده شد!';
    button.classList.remove('btn-success');
    button.classList.add('btn-outline-success');

    // Reset button after 2 seconds
    setTimeout(() => {
        button.innerHTML = originalText;
        button.classList.remove('btn-outline-success');
        button.classList.add('btn-success');
    }, 2000);

    // Here you would typically add the product to cart
    console.log(`Added ${quantity} of ${productId} to cart`);
}

function goToCart() {
    // Close modal and redirect to cart
    hideAddToCartModal();

    // Redirect to cart page
    window.location.href = 'shopping cart.html';
}

// Function to show the suggestion modal (call this when adding a product to cart)
function showAddToCartModal() {
    document.getElementById('addToCartModal').style.display = 'block';
}

// Function to hide the modal
function hideAddToCartModal() {
    document.getElementById('addToCartModal').style.display = 'none';
}

// Function to show the special offer modal
function showSpecialOfferModal() {
    document.getElementById('specialOfferModal').style.display = 'block';
}

// Function to hide the special offer modal
function hideSpecialOfferModal() {
    document.getElementById('specialOfferModal').style.display = 'none';
}

// Persian number conversion functions
function toPersianNumbers(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.toString().replace(/\d/g, (digit) => persianNumbers[parseInt(digit)]);
}

function fromPersianNumbers(str) {
    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.replace(/[۰-۹]/g, (char) => persianNumbers.indexOf(char).toString());
}

// Quantity control functions
function updateQuantity(displayId, quantity) {
    const displayElement = document.getElementById(displayId);

    if (displayElement) {
        displayElement.textContent = toPersianNumbers(quantity);
    }
}

function increaseQuantity(displayId) {
    const displayElement = document.getElementById(displayId);
    if (displayElement) {
        const currentQuantity = parseInt(fromPersianNumbers(displayElement.textContent)) || 0;
        const newQuantity = currentQuantity + 1;
        updateQuantity(displayId, newQuantity);
    }
}

function decreaseQuantity(displayId) {
    const displayElement = document.getElementById(displayId);
    if (displayElement) {
        const currentQuantity = parseInt(fromPersianNumbers(displayElement.textContent)) || 0;
        if (currentQuantity > 0) {
            const newQuantity = currentQuantity - 1;
            updateQuantity(displayId, newQuantity);
        }
    }
}

// Add to cart functions
function addToCart(productId, quantityDisplayId) {
    const quantityElement = document.getElementById(quantityDisplayId);
    if (quantityElement) {
        const quantity = parseInt(fromPersianNumbers(quantityElement.textContent)) || 0;
        if (quantity > 0) {
            // Add quantity to URL as parameter
            const currentUrl = new URL(window.location.href);
            currentUrl.searchParams.set(productId, quantity);
            window.history.pushState({}, '', currentUrl);

            // Show success message
            alert(`محصول با تعداد ${toPersianNumbers(quantity)} به سبد خرید اضافه شد!`);
            
            // Close the modal after adding to cart
            hideAddToCartModal();
        } else {
            alert('لطفاً ابتدا تعداد مورد نظر را انتخاب کنید.');
        }
    }
}

// Initialize quantity controls when DOM is loaded
(function() {
    let initialized = false;
    
    function initializeModalControls() {
        if (initialized) return;
        initialized = true;
        
        // Shopping cart modal controls - Product 1
        const cartPlus1 = document.getElementById('quantity-plus-1');
        const cartMinus1 = document.getElementById('quantity-minus-1');

        if (cartPlus1) {
            cartPlus1.addEventListener('click', function () {
                increaseQuantity('quantity-display-1');
            });
        }

        if (cartMinus1) {
            cartMinus1.addEventListener('click', function () {
                decreaseQuantity('quantity-display-1');
            });
        }

        // Shopping cart modal controls - Product 2
        const cartPlus2 = document.getElementById('quantity-plus-2');
        const cartMinus2 = document.getElementById('quantity-minus-2');

        if (cartPlus2) {
            cartPlus2.addEventListener('click', function () {
                increaseQuantity('quantity-display-2');
            });
        }

        if (cartMinus2) {
            cartMinus2.addEventListener('click', function () {
                decreaseQuantity('quantity-display-2');
            });
        }

        // Suggested banner modal controls - Product 1
        const suggestedPlus1 = document.getElementById('suggested-quantity-plus-1');
        const suggestedMinus1 = document.getElementById('suggested-quantity-minus-1');

        if (suggestedPlus1) {
            suggestedPlus1.addEventListener('click', function () {
                increaseQuantity('suggested-quantity-display-1');
            });
        }

        if (suggestedMinus1) {
            suggestedMinus1.addEventListener('click', function () {
                decreaseQuantity('suggested-quantity-display-1');
            });
        }

        // Suggested banner modal controls - Product 2
        const suggestedPlus2 = document.getElementById('suggested-quantity-plus-2');
        const suggestedMinus2 = document.getElementById('suggested-quantity-minus-2');

        if (suggestedPlus2) {
            suggestedPlus2.addEventListener('click', function () {
                increaseQuantity('suggested-quantity-display-2');
            });
        }

        if (suggestedMinus2) {
            suggestedMinus2.addEventListener('click', function () {
                decreaseQuantity('suggested-quantity-display-2');
            });
        }

        // Add to cart button event listeners
        // Shopping cart modal buttons
        const addToCart1 = document.getElementById('add-to-cart-1');
        const addToCart2 = document.getElementById('add-to-cart-2');

        if (addToCart1) {
            addToCart1.addEventListener('click', function () {
                addToCart('product1', 'quantity-display-1');
            });
        }

        if (addToCart2) {
            addToCart2.addEventListener('click', function () {
                addToCart('product2', 'quantity-display-2');
            });
        }

        // Suggested banner modal buttons
        const suggestedAddToCart1 = document.getElementById('suggested-add-to-cart-1');
        const suggestedAddToCart2 = document.getElementById('suggested-add-to-cart-2');

        if (suggestedAddToCart1) {
            suggestedAddToCart1.addEventListener('click', function () {
                addToCart('suggested-product1', 'suggested-quantity-display-1');
            });
        }

        if (suggestedAddToCart2) {
            suggestedAddToCart2.addEventListener('click', function () {
                addToCart('suggested-product2', 'suggested-quantity-display-2');
            });
        }
    }
    
    // Initialize on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', initializeModalControls);
    
    // Also try to initialize immediately in case DOM is already loaded
    if (document.readyState === 'loading') {
        // DOM is still loading
    } else {
        // DOM is already loaded
        initializeModalControls();
    }
})();





// Open mobile profile offcanvas on clicking existing Open-profile-button without changing it
(function () {
    const trigger = document.querySelector('.Open-profile-button');
    const offcanvasEl = document.getElementById('profileOffcanvas');
    if (!trigger || !offcanvasEl || !window.bootstrap) return;
    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
    trigger.addEventListener('click', function (e) {
        // only on small screens as requested
        if (window.matchMedia('(max-width: 500px)').matches) {
            e.preventDefault();
            offcanvas.show();
        }
    });
})();
// Remove favorite items functionality
document.addEventListener('DOMContentLoaded', function () {
    const closeButtons = document.querySelectorAll('.Close-Favorites-Box-Icon');

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            const itemId = this.getAttribute('data-item-id');
            const favoriteItem = document.getElementById('favorite-item-' + itemId);

            if (favoriteItem) {
                // Show confirmation dialog
                if (confirm('آیا مطمئن هستید که می‌خواهید این محصول را از علاقه‌مندی‌ها حذف کنید؟')) {
                    // Add fade out animation
                    favoriteItem.style.transition = 'opacity 0.3s ease-out';
                    favoriteItem.style.opacity = '0';

                    // Remove element after animation
                    setTimeout(function () {
                        favoriteItem.remove();

                        // Check if no items left
                        const remainingItems = document.querySelectorAll('[id^="favorite-item-"]');
                        if (remainingItems.length === 0) {
                            const favoritesContainer = document.querySelector('.favorites-main-col');
                            if (favoritesContainer) {
                                favoritesContainer.innerHTML = '<div class="text-center py-5"><h5 class="text-muted">هیچ محصولی در علاقه‌مندی‌ها وجود ندارد</h5></div>';
                            }
                        }
                    }, 300);
                }
            }
        });
    });
});

// Address selection functionality
function selectAddress(element) {
    // Remove selected class from all address boxes
    const allAddressBoxes = document.querySelectorAll('.address-box');
    allAddressBoxes.forEach(box => {
        box.classList.remove('selected');
    });

    // Add selected class to clicked address box
    element.classList.add('selected');
}

// Open mobile profile offcanvas on clicking existing Open-profile-button without changing it
(function () {
    const trigger = document.querySelector('.Open-profile-button');
    const offcanvasEl = document.getElementById('profileOffcanvas');
    if (!trigger || !offcanvasEl || !window.bootstrap) return;
    const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
    trigger.addEventListener('click', function (e) {
        // only on small screens as requested
        if (window.matchMedia('(max-width: 500px)').matches) {
            e.preventDefault();
            offcanvas.show();
        }
    });
})();
// Remove favorite items functionality
document.addEventListener('DOMContentLoaded', function () {
    const closeButtons = document.querySelectorAll('.Close-Favorites-Box-Icon');

    closeButtons.forEach(function (button) {
        button.addEventListener('click', function (e) {
            e.preventDefault();

            const itemId = this.getAttribute('data-item-id');
            const favoriteItem = document.getElementById('favorite-item-' + itemId);

            if (favoriteItem) {
                // Show confirmation dialog
                if (confirm('آیا مطمئن هستید که می‌خواهید این محصول را از علاقه‌مندی‌ها حذف کنید؟')) {
                    // Add fade out animation
                    favoriteItem.style.transition = 'opacity 0.3s ease-out';
                    favoriteItem.style.opacity = '0';

                    // Remove element after animation
                    setTimeout(function () {
                        favoriteItem.remove();

                        // Check if no items left
                        const remainingItems = document.querySelectorAll('[id^="favorite-item-"]');
                        if (remainingItems.length === 0) {
                            const favoritesContainer = document.querySelector('.favorites-main-col');
                            if (favoritesContainer) {
                                favoritesContainer.innerHTML = '<div class="text-center py-5"><h5 class="text-muted">هیچ محصولی در علاقه‌مندی‌ها وجود ندارد</h5></div>';
                            }
                        }
                    }, 300);
                }
            }
        });
    });
});


(function () {
    const container = document.querySelector('.auto-scroll-slider');
    if (!container) return;
    const track = container.querySelector('.auto-scroll-track');
    if (!track) return;
    const prevBtn = container.querySelector('.auto-scroll-btn.prev');
    const nextBtn = container.querySelector('.auto-scroll-btn.next');
    // calculate one item width (including margin/gap)
    function getItemWidth() {
        const firstItem = track.querySelector('.col-lg-1');
        if (!firstItem) return Math.min(200, container.clientWidth / 4);
        const rect = firstItem.getBoundingClientRect();
        // include horizontal margin if any
        const style = window.getComputedStyle(firstItem);
        const marginLeft = parseFloat(style.marginLeft) || 0;
        const marginRight = parseFloat(style.marginRight) || 0;
        return rect.width + marginLeft + marginRight;
    }
    let scrollAmount = getItemWidth();
    const isRTL = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';

    function scrollByDir(delta) {
        track.scrollBy({ left: delta, behavior: 'smooth' });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? scrollAmount : -scrollAmount);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            scrollAmount = getItemWidth();
            scrollByDir(isRTL ? -scrollAmount : scrollAmount);
        });
    }
})();

// Category Submenu Toggle Script
function toggleCategorySubmenu() {
    const submenu = document.getElementById('categorySubmenu');

    // Convert to dropdown style with JavaScript
    if (submenu.classList.contains('d-none')) {
        // Show as dropdown
        submenu.style.position = 'absolute';
        submenu.style.top = '17%';
        submenu.style.right = ' 7.5%';
        submenu.style.width = '50%';
        submenu.style.backgroundColor = 'white';
        submenu.style.border = '1px solid #e0e0e0';
        submenu.style.borderRadius = '8px';
        submenu.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        submenu.style.zIndex = '1000';
        submenu.style.padding = '20px';
        submenu.style.marginTop = '10px';
        submenu.style.transition = 'all 0.3s ease-in-out';
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        submenu.classList.remove('d-none');

        // Trigger animation
        setTimeout(() => {
            submenu.style.opacity = '1';
            submenu.style.transform = 'translateY(0)';
        }, 10);
    } else {
        // Hide dropdown
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
}

function toggleCategoryColumns(category) {
    // Remove active class from all items
    const allItems = document.querySelectorAll('.category-item');
    allItems.forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item
    event.target.closest('.category-item').classList.add('active');

    // Hide all columns first
    const allColumns = document.querySelectorAll('.category-column');
    allColumns.forEach(column => {
        column.classList.add('d-none');
        column.classList.remove('show');
    });

    // Show columns for selected category
    const column2 = document.getElementById('headersColumn2');
    const column3 = document.getElementById('headersColumn3');

    if (column2.classList.contains('d-none')) {
        // Show columns with animation
        setTimeout(() => {
            column2.classList.remove('d-none');
            column3.classList.remove('d-none');

            // Trigger animation
            setTimeout(() => {
                column2.classList.add('show');
                column3.classList.add('show');
            }, 10);
        }, 100);
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
    const submenu = document.getElementById('categorySubmenu');
    const categoryNav = document.querySelector('.Category-nav');

    if (!categoryNav.contains(event.target) && !submenu.contains(event.target)) {
        submenu.style.opacity = '0';
        submenu.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            submenu.classList.add('d-none');
        }, 300);
    }
});

// Make navigation position relative
document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.nav-box');
    if (nav) nav.style.position = 'relative';

    // Manage offcanvas interactions between #nav and #sparkSidebar
    const navOffcanvasEl = document.getElementById('nav');
    const sparkOffcanvasEl = document.getElementById('sparkSidebar');
    if (window.bootstrap && navOffcanvasEl && sparkOffcanvasEl) {
        const navOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(navOffcanvasEl);
        const sparkOffcanvas = bootstrap.Offcanvas.getOrCreateInstance(sparkOffcanvasEl);

        // If spark opens, hide nav to avoid two offcanvas at once
        sparkOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { navOffcanvas.hide(); } catch (_) { }
        });

        // When spark closes, reopen nav
        sparkOffcanvasEl.addEventListener('hidden.bs.offcanvas', function () {
            try { navOffcanvas.show(); } catch (_) { }
        });

        // If nav opens while spark visible, hide spark
        navOffcanvasEl.addEventListener('show.bs.offcanvas', function () {
            try { sparkOffcanvas.hide(); } catch (_) { }
        });
    }
});

// Scroll to top button visibility
document.addEventListener('DOMContentLoaded', function () {
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (!scrollTopBtn) return;

    // Function to show/hide scroll button based on scroll position
    function toggleScrollButton() {
        // Get the height of the first section (nav + slider area)
        // Approximately 600-700px based on the layout
        const firstSectionHeight = 650;

        if (window.scrollY > firstSectionHeight) {
            // Show button with fade-in animation
            scrollTopBtn.style.display = 'flex';
            setTimeout(() => {
                scrollTopBtn.style.opacity = '1';
            }, 10);
        } else {
            // Hide button with fade-out animation
            scrollTopBtn.style.opacity = '0';
            setTimeout(() => {
                if (scrollTopBtn.style.opacity === '0') {
                    scrollTopBtn.style.display = 'none';
                }
            }, 300);
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', toggleScrollButton);

    // Call once on page load to set initial state
    toggleScrollButton();
});
