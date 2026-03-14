// Common Functions for Pet Resort Website
class PetResortCommon {
    constructor() {
        this.currentLang = localStorage.getItem('lang') || 'ar';
        this.currentCurr = localStorage.getItem('curr') || 'usd';
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.loadPreferences();
        this.setupEventListeners();
        this.setupSmoothScrolling();
        this.setupFormHandlers();
    }
    
    loadPreferences() {
        // Load language preference
        const langBtn = document.getElementById('langBtn');
        if (langBtn) {
            const langNames = {
                ar: 'العربية',
                en: 'English',
                zh: '中文'
            };
            langBtn.textContent = langNames[this.currentLang] + ' ▾';
        }
        
        // Load currency preference
        const currSelect = document.getElementById('currSelect');
        if (currSelect) {
            currSelect.value = this.currentCurr;
        }
        
        // Load theme preference
        if (this.currentTheme === 'dark') {
            document.body.classList.add('dark');
            const themeBtn = document.getElementById('themeBtn');
            if (themeBtn) themeBtn.textContent = '☀️';
        }
        
        // Set HTML attributes
        document.documentElement.lang = this.currentLang;
        document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
    }
    
    setupEventListeners() {
        // Language dropdown menu
        document.addEventListener('click', (e) => {
            const dropdown = document.querySelector('.lang-dropdown');
            if (!dropdown) return;
            
            if (dropdown.contains(e.target)) {
                const menu = dropdown.querySelector('.lang-menu');
                const btn = dropdown.querySelector('button');
                const expanded = btn.getAttribute('aria-expanded') === 'true';
                menu.style.display = expanded ? 'none' : 'block';
                btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
            } else {
                const menu = dropdown.querySelector('.lang-menu');
                if (menu) menu.style.display = 'none';
                const btn = dropdown.querySelector('button');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Language menu items
        document.querySelectorAll('.lang-menu li').forEach(li => {
            li.addEventListener('click', (e) => {
                e.preventDefault();
                const chosen = li.getAttribute('data-lang');
                this.changeLanguage(chosen);
                
                const menu = li.closest('.lang-menu');
                if (menu) menu.style.display = 'none';
                const btn = document.getElementById('langBtn');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        });
    }
    
    setupSmoothScrolling() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    setupFormHandlers() {
        // Generic form submission handler
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            if (!form.hasAttribute('data-no-default-handler')) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleFormSubmission(form);
                });
            }
        });
    }
    
    changeLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('lang', lang);
        
        // Update HTML attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update language button
        const langBtn = document.getElementById('langBtn');
        if (langBtn) {
            const langNames = {
                ar: 'العربية',
                en: 'English',
                zh: '中文'
            };
            langBtn.textContent = langNames[lang] + ' ▾';
        }
        
        // Trigger language change event for LanguageManager
        if (window.LanguageManager) {
            const langManager = new LanguageManager();
            langManager.applyLanguage(lang);
        }
    }
    
    changeCurrency(select) {
        const value = select.value;
        this.currentCurr = value;
        localStorage.setItem('curr', value);
    }
    
    toggleTheme(btn) {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        
        if (isDark) {
            btn.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
            this.currentTheme = 'dark';
        } else {
            btn.textContent = '🌙';
            localStorage.setItem('theme', 'light');
            this.currentTheme = 'light';
        }
    }
    
    handleFormSubmission(form) {
        // Generic form submission handler
        const formData = new FormData(form);
        const formType = this.getFormType(form);
        
        switch (formType) {
            case 'contact':
                this.handleContactForm(formData);
                break;
            case 'booking':
                this.handleBookingForm(formData);
                break;
            case 'newsletter':
                this.handleNewsletterForm(formData);
                break;
            default:
                this.handleGenericForm(formData);
        }
    }
    
    getFormType(form) {
        if (form.id === 'contactForm') return 'contact';
        if (form.id === 'bookingForm') return 'booking';
        if (form.classList.contains('newsletter-form')) return 'newsletter';
        return 'generic';
    }
    
    handleContactForm(formData) {
        const urgency = formData.get('urgency') || 'normal';
        const responseTime = urgency === 'emergency' ? 'ساعة واحدة' : 
                           urgency === 'urgent' ? '4 ساعات' : '24 ساعة';
        
        const message = this.currentLang === 'ar' ? 
            `شكراً لتواصلك معنا!\n\nسنتواصل معك خلال ${responseTime} للرد على استفسارك.` :
            `Thank you for contacting us!\n\nWe will contact you within ${responseTime} to respond to your inquiry.`;
        
        alert(message);
        document.getElementById('contactForm').reset();
    }
    
    handleBookingForm(formData) {
        const checkin = new Date(formData.get('checkin'));
        const checkout = new Date(formData.get('checkout'));
        
        if (checkout <= checkin) {
            const message = this.currentLang === 'ar' ? 
                'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول' :
                'Checkout date must be after check-in date';
            alert(message);
            return;
        }
        
        const days = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
        const petName = formData.get('pet-name');
        
        const message = this.currentLang === 'ar' ? 
            `شكراً لحجزك!\n\nتفاصيل الحجز:\nالحيوان: ${petName}\nالمدة: ${days} أيام\nسنتواصل معك قريباً لتأكيد الحجز والدفع.` :
            `Thank you for your booking!\n\nBooking Details:\nPet: ${petName}\nDuration: ${days} days\nWe will contact you soon to confirm the booking and payment.`;
        
        alert(message);
        document.getElementById('bookingForm').reset();
    }
    
    handleNewsletterForm(formData) {
        const message = this.currentLang === 'ar' ? 
            'شكراً لاشتراكك في نشرتنا البريدية! ستصلك أحدث المقالات والنصائح قريباً.' :
            'Thank you for subscribing to our newsletter! You will receive the latest articles and tips soon.';
        
        alert(message);
        document.querySelector('.newsletter-form').reset();
    }
    
    handleGenericForm(formData) {
        const message = this.currentLang === 'ar' ? 
            'شكراً لتواصلك معنا! سنتواصل معك قريباً.' :
            'Thank you for contacting us! We will get back to you soon.';
        
        alert(message);
        const forms = document.querySelectorAll('form');
        forms.forEach(form => form.reset());
    }
    
    // Utility functions
    formatDate(date) {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(date).toLocaleDateString(this.currentLang, options);
    }
    
    formatCurrency(amount) {
        const symbols = {
            usd: '$',
            cny: '¥'
        };
        return symbols[this.currentCurr] + amount;
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    validatePhone(phone) {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone) && phone.length >= 10;
    }
    
    // Gallery functions
    setupGalleryFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const items = document.querySelectorAll('.gallery-item');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                
                items.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Video functions
    setupVideoPlayers() {
        const playButtons = document.querySelectorAll('.play-button');
        playButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = this.currentLang === 'ar' ? 
                    'سيتم تشغيل الفيديو قريباً. هذه ميزة تجريبية.' :
                    'Video will play soon. This is a demo feature.';
                alert(message);
            });
        });
    }
    
    // Date validation for booking forms
    setupDateValidation() {
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');
        
        if (checkinInput && checkoutInput) {
            const today = new Date().toISOString().split('T')[0];
            checkinInput.setAttribute('min', today);
            checkoutInput.setAttribute('min', today);
            
            checkinInput.addEventListener('change', () => {
                checkoutInput.setAttribute('min', checkinInput.value);
                if (checkoutInput.value && new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
                    checkoutInput.value = '';
                }
            });
        }
    }
    
    // Reset form function
    resetForm(formId) {
        if (confirm(this.currentLang === 'ar' ? 'هل أنت متأكد من إعادة تعيين النموذج؟' : 'Are you sure you want to reset the form?')) {
            document.getElementById(formId).reset();
        }
    }
}

// Global functions for inline event handlers
window.changeCurr = function(select) {
    if (window.petResort) {
        window.petResort.changeCurrency(select);
    }
};

window.toggleTheme = function(btn) {
    if (window.petResort) {
        window.petResort.toggleTheme(btn);
    }
};

window.subscribeNewsletter = function(event) {
    event.preventDefault();
    if (window.petResort) {
        window.petResort.handleNewsletterForm(new FormData(event.target));
    }
};

window.resetForm = function(formId) {
    if (window.petResort) {
        window.petResort.resetForm(formId);
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.petResort = new PetResortCommon();
    
    // Setup specific features if they exist
    if (document.querySelector('.filter-btn')) {
        window.petResort.setupGalleryFilters();
    }
    
    if (document.querySelector('.play-button')) {
        window.petResort.setupVideoPlayers();
    }
    
    if (document.getElementById('checkin')) {
        window.petResort.setupDateValidation();
    }
});

// Export for use in other scripts
window.PetResortCommon = PetResortCommon;
