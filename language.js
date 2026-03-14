// Language Translation System
const translations = {
    ar: {
        // Navigation
        logo: "🐾 منتجع الحيوانات",
        nav: {
            home: "الرئيسية",
            about: "حول المنتجع",
            services: "الخدمات",
            booking: "الحجز",
            gallery: "المعرض",
            blog: "المدونة",
            contact: "تواصل معنا"
        },
        
        // Hero Section
        hero: {
            title: "مرحباً بك في منتجع الحيوانات الأليفة الفاخر",
            subtitle: "مأوى شامل وآمن لحيواناتك الأليفة مع أفضل الخدمات والرعاية 24/7",
            cta: "اطلب خدمة الآن"
        },
        
        // About Section
        about: {
            title: "عن منتجعنا",
            description: "نحن نوفر خدمات رعاية شاملة للحيوانات الأليفة بأعلى معايير الجودة والأمان. فريقنا المتخصص مُدرب على التعامل مع جميع احتياجات حيوانك الخاص."
        },
        
        // Services Section
        services: {
            title: "خدماتنا الرئيسية",
            items: {
                accommodation: {
                    title: "🏨 الإقامة الفاخرة",
                    features: [
                        "غرف مزودة بتدفئة/تبريد تحت الأرضية",
                        "تلفاز لتلطيف أجواء الانتظار",
                        "مراقبة مستمرة للحيوانات",
                        "راحة وأمان تام"
                    ]
                },
                grooming: {
                    title: "💇‍♀️ صالة الحلاقة ومنتجع المرافق",
                    features: [
                        "خدمات حلاقة احترافية",
                        "علاجات تجميلية وعناية",
                        "خدمات تنظيف متخصصة",
                        "منتجات عناية عالية الجودة"
                    ]
                },
                transport: {
                    title: "🚗 خدمة التوصيل والاستقبال",
                    features: [
                        "توصيل من وإلى المكان",
                        "سيارات معقمة وآمنة",
                        "سائقون مدربون ومحترفون",
                        "وقت محدد وموثوق"
                    ]
                },
                veterinary: {
                    title: "🏥 الخدمات البيطرية",
                    features: [
                        "خدمات بيطرية متاحة 24/7",
                        "طبيب بيطري متخصص",
                        "إسعافات أولية وطوارئ",
                        "استشارات صحية"
                    ]
                },
                activities: {
                    title: "🌲 الأنشطة والألعاب",
                    features: [
                        "التمشية في الغابات والمنتزهات",
                        "مراعي خارجية آمنة وواسعة",
                        "حظيرة لعب داخلية مكيفة",
                        "مسارات رشاقة وتمارين"
                    ]
                },
                extra: {
                    title: "✨ خدمات إضافية",
                    features: [
                        "مساحة عشب خاصة آمنة",
                        "حفرة رمل آمنة للعب",
                        "تحديثات وصور يومية",
                        "مكافآت خاصة"
                    ]
                }
            }
        },
        
        // Packages Section
        packages: {
            title: "حزمنا المميزة",
            premium: {
                title: "⭐ الحزمة المميزة",
                subtitle: "أفضل خدمة شاملة",
                features: [
                    "المشي 4 مرات يوميًا",
                    "ممارسة 4 أنشطة يومية",
                    "مساحة عشب خاصة",
                    "تحديثات يومية وصور",
                    "مكافآت خاصة",
                    "خدمات بيطرية 24/7",
                    "غرفة مكيفة مريحة"
                ]
            },
            classic: {
                title: "💎 الحزمة الكلاسيكية",
                subtitle: "خدمة متوازنة",
                features: [
                    "المشي 3 مرات يوميًا",
                    "ممارسة 3 أنشطة يومية",
                    "حظيرة لعب داخلية",
                    "منطقة استرخاء آمنة",
                    "جلسة حلاقة وتنظيف",
                    "خدمات بيطرية 24/7",
                    "وجبات صحية منتظمة"
                ]
            },
            daily: {
                title: "🐕 الحزمة اليومية",
                subtitle: "خدمة أساسية",
                features: [
                    "المشي مرتين يوميًا",
                    "منطقة لعب خارجية",
                    "مسارات رشاقة",
                    "حفرة رمل آمنة",
                    "منطقة استرخاء",
                    "خدمات بيطرية 24/7",
                    "الإقامة المريحة"
                ]
            },
            note: "ملاحظة: تتوفر حزم مخصصة للإقامات الطويلة أو للحيوانات ذات المتطلبات الإضافية. يرجى التواصل معنا لترتيب حزمتك المخصصة."
        },
        
        // Facilities Section
        facilities: {
            title: "مرافقنا المتقدمة",
            items: [
                { icon: "🏠", title: "غرف مريحة", desc: "غرف مزودة بتدفئة وتبريد تحت الأرضية" },
                { icon: "📺", title: "تلفاز ترفيهي", desc: "تلفاز في كل غرفة لتلطيف الأجواء" },
                { icon: "🌳", title: "مراعي خارجية", desc: "مساحات آمنة وواسعة للعب والركض" },
                { icon: "🎪", title: "حظيرة لعب داخلية", desc: "مساحة مكيفة آمنة للعب والتمرين" },
                { icon: "🏥", title: "عيادة بيطرية", desc: "خدمات بيطرية متاحة على مدار الساعة" },
                { icon: "🛁", title: "صالة حلاقة", desc: "خدمات حلاقة وعناية احترافية" },
                { icon: "🌱", title: "مساحة عشب خاصة", desc: "مشروع وآمن لخصوصية الحيوانات" },
                { icon: "🍽️", title: "وجبات صحية", desc: "وجبات متنوعة وصحية ومتوازنة" },
                { icon: "📷", title: "تحديثات يومية", desc: "صور وفيديوهات يومية لحيوانك" }
            ]
        },
        
        // Contact Section
        contact: {
            title: "تواصل معنا",
            info: {
                title: "معلومات التواصل",
                phone: "📞 الهاتف",
                email: "📧 البريد الإلكتروني",
                address: "📍 العنوان",
                hours: "⏰ ساعات العمل"
            },
            form: {
                name: "اسمك الكامل *",
                email: "البريد الإلكتروني *",
                phone: "رقم الهاتف *",
                petType: "نوع الحيوان الأليف",
                package: "الحزمة المطلوبة",
                message: "رسالتك *",
                submit: "إرسال الرسالة"
            }
        },
        
        // Footer
        footer: {
            copyright: "© 2026 منتجع الحيوانات الأليفة. جميع الحقوق محفوظة.",
            tagline: "تصميم حديث وآمن | خدمات متميزة | رعاية 24/7"
        }
    },
    
    en: {
        // Navigation
        logo: "🐾 Pet Resort",
        nav: {
            home: "Home",
            about: "About",
            services: "Services",
            booking: "Booking",
            gallery: "Gallery",
            blog: "Blog",
            contact: "Contact"
        },
        
        // Hero Section
        hero: {
            title: "Welcome to Our Luxury Pet Resort",
            subtitle: "A comprehensive and safe shelter for your pets with the best services and 24/7 care",
            cta: "Request Service Now"
        },
        
        // About Section
        about: {
            title: "About Our Resort",
            description: "We provide comprehensive pet care services with the highest standards of quality and safety. Our specialized team is trained to handle all your pet's needs."
        },
        
        // Services Section
        services: {
            title: "Our Main Services",
            items: {
                accommodation: {
                    title: "🏨 Luxury Accommodation",
                    features: [
                        "Rooms with underfloor heating/cooling",
                        "TV for entertainment",
                        "Continuous pet monitoring",
                        "Complete comfort and safety"
                    ]
                },
                grooming: {
                    title: "💇‍♀️ Grooming Spa",
                    features: [
                        "Professional grooming services",
                        "Beauty treatments and care",
                        "Specialized cleaning services",
                        "High-quality care products"
                    ]
                },
                transport: {
                    title: "🚗 Pickup & Delivery Service",
                    features: [
                        "Door-to-door transportation",
                        "Sanitized and safe vehicles",
                        "Trained and professional drivers",
                        "Reliable and punctual timing"
                    ]
                },
                veterinary: {
                    title: "🏥 Veterinary Services",
                    features: [
                        "24/7 veterinary services available",
                        "Specialized veterinarian",
                        "First aid and emergencies",
                        "Health consultations"
                    ]
                },
                activities: {
                    title: "🌲 Activities & Games",
                    features: [
                        "Walks in forests and parks",
                        "Safe and spacious outdoor areas",
                        "Air-conditioned indoor play area",
                        "Agility courses and exercises"
                    ]
                },
                extra: {
                    title: "✨ Additional Services",
                    features: [
                        "Private safe grass area",
                        "Safe sandpit for playing",
                        "Daily updates and photos",
                        "Special treats and rewards"
                    ]
                }
            }
        },
        
        // Packages Section
        packages: {
            title: "Our Premium Packages",
            premium: {
                title: "⭐ Premium Package",
                subtitle: "Best comprehensive service",
                features: [
                    "4 walks daily",
                    "4 daily activities",
                    "Private grass area",
                    "Daily updates and photos",
                    "Special treats",
                    "24/7 veterinary services",
                    "Comfortable air-conditioned room"
                ]
            },
            classic: {
                title: "💎 Classic Package",
                subtitle: "Balanced service",
                features: [
                    "3 walks daily",
                    "3 daily activities",
                    "Indoor play area",
                    "Safe relaxation area",
                    "Grooming and cleaning session",
                    "24/7 veterinary services",
                    "Regular healthy meals"
                ]
            },
            daily: {
                title: "🐕 Daily Package",
                subtitle: "Basic service",
                features: [
                    "2 walks daily",
                    "Outdoor play area",
                    "Agility courses",
                    "Safe sandpit",
                    "Relaxation area",
                    "24/7 veterinary services",
                    "Comfortable accommodation"
                ]
            },
            note: "Note: Custom packages available for long stays or pets with special requirements. Please contact us to arrange your custom package."
        },
        
        // Facilities Section
        facilities: {
            title: "Our Advanced Facilities",
            items: [
                { icon: "🏠", title: "Comfortable Rooms", desc: "Rooms with underfloor heating and cooling" },
                { icon: "📺", title: "Entertainment TV", desc: "TV in every room for entertainment" },
                { icon: "🌳", title: "Outdoor Areas", desc: "Safe and spacious areas for play and running" },
                { icon: "🎪", title: "Indoor Play Area", desc: "Air-conditioned safe area for play and exercise" },
                { icon: "🏥", title: "Veterinary Clinic", desc: "24/7 veterinary services available" },
                { icon: "🛁", title: "Grooming Salon", desc: "Professional grooming and care services" },
                { icon: "🌱", title: "Private Grass Area", desc: "Safe and private for pet privacy" },
                { icon: "🍽️", title: "Healthy Meals", desc: "Varied, healthy and balanced meals" },
                { icon: "📷", title: "Daily Updates", desc: "Daily photos and videos of your pet" }
            ]
        },
        
        // Contact Section
        contact: {
            title: "Contact Us",
            info: {
                title: "Contact Information",
                phone: "📞 Phone",
                email: "📧 Email",
                address: "📍 Address",
                hours: "⏰ Working Hours"
            },
            form: {
                name: "Your Full Name *",
                email: "Email Address *",
                phone: "Phone Number *",
                petType: "Pet Type",
                package: "Required Package",
                message: "Your Message *",
                submit: "Send Message"
            }
        },
        
        // Footer
        footer: {
            copyright: "© 2026 Pet Resort. All rights reserved.",
            tagline: "Modern & Safe Design | Premium Services | 24/7 Care"
        }
    },
    
    zh: {
        // Navigation
        logo: "🐾 宠物度假村",
        nav: {
            home: "首页",
            about: "关于我们",
            services: "服务",
            booking: "预订",
            gallery: "画廊",
            blog: "博客",
            contact: "联系我们"
        },
        
        // Hero Section
        hero: {
            title: "欢迎来到我们的豪华宠物度假村",
            subtitle: "为您的宠物提供全面安全的庇护所，拥有最佳服务和24/7护理",
            cta: "立即请求服务"
        },
        
        // About Section
        about: {
            title: "关于我们的度假村",
            description: "我们提供全面的宠物护理服务，具有最高的质量和安全标准。我们的专业团队接受过处理您宠物所有需求的培训。"
        },
        
        // Services Section
        services: {
            title: "我们的主要服务",
            items: {
                accommodation: {
                    title: "🏨 豪华住宿",
                    features: [
                        "配备地暖/制冷的房间",
                        "娱乐电视",
                        "持续宠物监控",
                        "完全的舒适和安全"
                    ]
                },
                grooming: {
                    title: "💇‍♀️ 美容水疗",
                    features: [
                        "专业美容服务",
                        "美容治疗和护理",
                        "专业清洁服务",
                        "高质量护理产品"
                    ]
                },
                transport: {
                    title: "🚗 接送服务",
                    features: [
                        "门到门交通",
                        "消毒和安全车辆",
                        "训练有素的专业司机",
                        "可靠准时的时间"
                    ]
                },
                veterinary: {
                    title: "🏥 兽医服务",
                    features: [
                        "24/7兽医服务可用",
                        "专业兽医",
                        "急救和紧急情况",
                        "健康咨询"
                    ]
                },
                activities: {
                    title: "🌲 活动和游戏",
                    features: [
                        "在森林和公园散步",
                        "安全宽敞的户外区域",
                        "空调室内游乐区",
                        "敏捷课程和锻炼"
                    ]
                },
                extra: {
                    title: "✨ 附加服务",
                    features: [
                        "私人安全草坪区",
                        "安全游戏沙坑",
                        "每日更新和照片",
                        "特殊零食和奖励"
                    ]
                }
            }
        },
        
        // Packages Section
        packages: {
            title: "我们的优质套餐",
            premium: {
                title: "⭐ 高级套餐",
                subtitle: "最佳综合服务",
                features: [
                    "每日4次散步",
                    "4项日常活动",
                    "私人草坪区",
                    "每日更新和照片",
                    "特殊零食",
                    "24/7兽医服务",
                    "舒适空调房"
                ]
            },
            classic: {
                title: "💎 经典套餐",
                subtitle: "平衡服务",
                features: [
                    "每日3次散步",
                    "3项日常活动",
                    "室内游乐区",
                    "安全放松区",
                    "美容和清洁",
                    "24/7兽医服务",
                    "定期健康餐"
                ]
            },
            daily: {
                title: "🐕 日常套餐",
                subtitle: "基础服务",
                features: [
                    "每日2次散步",
                    "户外游乐区",
                    "敏捷课程",
                    "安全沙坑",
                    "放松区",
                    "24/7兽医服务",
                    "舒适住宿"
                ]
            },
            note: "注意：长期住宿或有特殊需求的宠物可提供定制套餐。请联系我们安排您的定制套餐。"
        },
        
        // Facilities Section
        facilities: {
            title: "我们的先进设施",
            items: [
                { icon: "🏠", title: "舒适房间", desc: "配备地暖和制冷的房间" },
                { icon: "📺", title: "娱乐电视", desc: "每个房间都有电视供娱乐" },
                { icon: "🌳", title: "户外区域", desc: "安全宽敞的游戏和跑步区域" },
                { icon: "🎪", title: "室内游乐区", desc: "空调安全区域供游戏和锻炼" },
                { icon: "🏥", title: "兽医诊所", desc: "24/7兽医服务可用" },
                { icon: "🛁", title: "美容沙龙", desc: "专业美容和护理服务" },
                { icon: "🌱", title: "私人草坪区", desc: "安全私密保护宠物隐私" },
                { icon: "🍽️", title: "健康餐", desc: "多样化、健康和平衡的餐食" },
                { icon: "📷", title: "每日更新", desc: "您宠物的每日照片和视频" }
            ]
        },
        
        // Contact Section
        contact: {
            title: "联系我们",
            info: {
                title: "联系信息",
                phone: "📞 电话",
                email: "📧 邮箱",
                address: "📍 地址",
                hours: "⏰ 营业时间"
            },
            form: {
                name: "您的全名 *",
                email: "邮箱地址 *",
                phone: "电话号码 *",
                petType: "宠物类型",
                package: "所需套餐",
                message: "您的留言 *",
                submit: "发送消息"
            }
        },
        
        // Footer
        footer: {
            copyright: "© 2026 宠物度假村。保留所有权利。",
            tagline: "现代安全设计 | 优质服务 | 24/7护理"
        }
    }
};

// Language Management System
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('lang') || 'ar';
        this.translations = translations;
        this.init();
    }
    
    init() {
        this.applyLanguage(this.currentLang);
        this.setupEventListeners();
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
    
    changeLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('lang', lang);
        this.applyLanguage(lang);
    }
    
    applyLanguage(lang) {
        const t = this.translations[lang];
        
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
        
        // Update logo
        const logo = document.querySelector('.logo');
        if (logo) logo.textContent = t.logo;
        
        // Update navigation
        const navLinks = document.querySelectorAll('nav ul li a');
        const navKeys = ['home', 'about', 'services', 'booking', 'gallery', 'blog', 'contact'];
        navLinks.forEach((link, index) => {
            if (navKeys[index] && t.nav[navKeys[index]]) {
                link.textContent = t.nav[navKeys[index]];
            }
        });
        
        // Update hero section
        const heroTitle = document.querySelector('.hero h1');
        const heroSubtitle = document.querySelector('.hero p');
        const heroCta = document.querySelector('.hero .cta-button');
        
        if (heroTitle) heroTitle.textContent = t.hero.title;
        if (heroSubtitle) heroSubtitle.textContent = t.hero.subtitle;
        if (heroCta) heroCta.textContent = t.hero.cta;
        
        // Update about section
        const aboutTitle = document.querySelector('#about h2, #about .container h2');
        const aboutDesc = document.querySelector('#about p, #about .container p');
        if (aboutTitle) aboutTitle.textContent = t.about.title;
        if (aboutDesc) aboutDesc.textContent = t.about.description;
        
        // Update services section
        const servicesTitle = document.querySelector('#services h2, #services .container h2');
        if (servicesTitle) servicesTitle.textContent = t.services.title;
        
        // Update service cards
        const serviceCards = document.querySelectorAll('.service-card');
        const serviceKeys = ['accommodation', 'grooming', 'transport', 'veterinary', 'activities', 'extra'];
        serviceCards.forEach((card, index) => {
            if (serviceKeys[index] && t.services.items[serviceKeys[index]]) {
                const service = t.services.items[serviceKeys[index]];
                const title = card.querySelector('h3');
                const features = card.querySelectorAll('ul li');
                
                if (title) title.textContent = service.title;
                features.forEach((feature, featureIndex) => {
                    if (service.features[featureIndex]) {
                        feature.textContent = service.features[featureIndex];
                    }
                });
            }
        });
        
        // Update packages section
        const packagesTitle = document.querySelector('#packages h2, #packages .container h2');
        if (packagesTitle) packagesTitle.textContent = t.packages.title;
        
        // Update package cards
        const packageCards = document.querySelectorAll('.package-card');
        const packageKeys = ['premium', 'classic', 'daily'];
        packageCards.forEach((card, index) => {
            if (packageKeys[index] && t.packages[packageKeys[index]]) {
                const pkg = t.packages[packageKeys[index]];
                const title = card.querySelector('.package-header h3');
                const subtitle = card.querySelector('.package-header p');
                const features = card.querySelectorAll('.package-content ul li');
                
                if (title) title.textContent = pkg.title;
                if (subtitle) subtitle.textContent = pkg.subtitle;
                features.forEach((feature, featureIndex) => {
                    if (pkg.features[featureIndex]) {
                        feature.textContent = pkg.features[featureIndex];
                    }
                });
            }
        });
        
        // Update packages note
        const packagesNote = document.querySelector('#packages p, #packages .container p');
        if (packagesNote) packagesNote.innerHTML = t.packages.note;
        
        // Update facilities section
        const facilitiesTitle = document.querySelector('#facilities h2, #facilities .container h2');
        if (facilitiesTitle) facilitiesTitle.textContent = t.facilities.title;
        
        // Update facility items
        const facilityItems = document.querySelectorAll('.facility-item');
        facilityItems.forEach((item, index) => {
            if (t.facilities.items[index]) {
                const facility = t.facilities.items[index];
                const icon = item.querySelector('.facility-icon');
                const title = item.querySelector('h3');
                const desc = item.querySelector('p');
                
                if (icon) icon.textContent = facility.icon;
                if (title) title.textContent = facility.title;
                if (desc) desc.textContent = facility.desc;
            }
        });
        
        // Update contact section
        const contactTitle = document.querySelector('#contact h2, #contact .container h2');
        if (contactTitle) contactTitle.textContent = t.contact.title;
        
        // Update contact form
        const contactForm = document.querySelector('#contact form, #contact .contact-wrapper form');
        if (contactForm) {
            const nameLabel = contactForm.querySelector('label[for="name"]');
            const emailLabel = contactForm.querySelector('label[for="email"]');
            const phoneLabel = contactForm.querySelector('label[for="phone"]');
            const petTypeLabel = contactForm.querySelector('label[for="pet-type"]');
            const packageLabel = contactForm.querySelector('label[for="package"]');
            const messageLabel = contactForm.querySelector('label[for="message"]');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            if (nameLabel) nameLabel.textContent = t.contact.form.name;
            if (emailLabel) emailLabel.textContent = t.contact.form.email;
            if (phoneLabel) phoneLabel.textContent = t.contact.form.phone;
            if (petTypeLabel) petTypeLabel.textContent = t.contact.form.petType;
            if (packageLabel) packageLabel.textContent = t.contact.form.package;
            if (messageLabel) messageLabel.textContent = t.contact.form.message;
            if (submitBtn) submitBtn.textContent = t.contact.form.submit;
        }
        
        // Update footer
        const footerCopyright = document.querySelector('footer p:first-child');
        const footerTagline = document.querySelector('footer p:last-child');
        if (footerCopyright) footerCopyright.textContent = t.footer.copyright;
        if (footerTagline) footerTagline.textContent = t.footer.tagline;
        
        // Update form placeholders
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageTextarea = document.getElementById('message');
        
        if (nameInput) nameInput.placeholder = t.contact.form.name.replace(' *', '');
        if (emailInput) emailInput.placeholder = t.contact.form.email.replace(' *', '');
        if (messageTextarea) messageTextarea.placeholder = t.contact.form.message.replace(' *', '');
    }
}

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageManager();
});

// Export for use in other scripts
window.LanguageManager = LanguageManager;
