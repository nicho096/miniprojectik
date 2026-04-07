/**
 * TECHSPHERE ULTIMATE SCRIPT
 * Author: TechSphere Community Dev Team
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Preloader Logic
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Trigger animasi hero setelah loading selesai
                revealElements();
            }, 600);
        }, 800); // Waktu loading buatan agar animasi terlihat
    });

    // 2. Sticky Navbar & Mobile Menu
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Menutup menu mobile saat link diklik
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 3. Theme Toggle (Dark / Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');

    // Cek preferensi sebelumnya di LocalStorage
    if(localStorage.getItem('theme') === 'dark') {
        body.classList.replace('light-theme', 'dark-theme');
        icon.classList.replace('bx-moon', 'bx-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            icon.classList.replace('bx-moon', 'bx-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            icon.classList.replace('bx-sun', 'bx-moon');
            localStorage.setItem('theme', 'light');
        }
    });

    // 4. Typing Effect di Hero Section
    const textArray = ["Websites.", "Applications.", "Innovations.", "The Future."];
    const typingDelay = 150;
    const erasingDelay = 100;
    const newTextDelay = 2000; 
    let textArrayIndex = 0;
    let charIndex = 0;
    const typedTextSpan = document.getElementById("typewriter");

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }
    // Mulai animasi ketik
    setTimeout(type, 2000);

    // 5. Advanced Scroll Reveal using Intersection Observer
    const revealElements = () => {
        const elements = document.querySelectorAll('[data-reveal]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    // Berhenti mengamati setelah muncul
                    observer.unobserve(entry.target); 
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

        elements.forEach(el => observer.observe(el));
    };

    // 6. Number Counter Animation
    const startCounters = () => {
        const counters = document.querySelectorAll('.counter');
        const speed = 100; // Semakin kecil semakin cepat

        counters.forEach(counter => {
            const animate = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(animate, 20);
                } else {
                    counter.innerText = target + (target > 90 ? "" : "+"); // Tambah + untuk efek visual
                }
            };
            animate();
        });
    };

    // Trigger counter saat stat-box terlihat di layar
    const statSection = document.querySelector('.stats-bar');
    if(statSection) {
        const statObserver = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                startCounters();
                statObserver.disconnect();
            }
        }, { threshold: 0.5 });
        statObserver.observe(statSection);
    }

    // 7. FAQ Accordion Logic
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Tutup semua yang lain dulu (Optional, hapus blok ini jika ingin bisa buka banyak)
            accordionItems.forEach(otherItem => {
                if(otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle yang di-klik
            item.classList.toggle('active');
        });
    });

    // 8. Modal / Popup Form Logic
    const modal = document.getElementById('joinModal');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const closeModalBtn = document.querySelector('.close-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Mencegah scroll background
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Mengembalikan scroll
    }

    closeModalBtn.addEventListener('click', closeModal);

    // Tutup modal jika klik di luar area form
    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            closeModal();
        }
    });

    // Form Submit Simulation
    const regForm = document.getElementById('registrationForm');
    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('fullname').value;
        const btn = regForm.querySelector('.btn-submit');
        
        // Animasi tombol loading
        btn.innerHTML = `<i class='bx bx-loader-alt bx-spin'></i> Memproses...`;
        
        setTimeout(() => {
            alert(`Pendaftaran Berhasil! Halo ${nama}, selamat datang di TechSphere Community. Silakan cek emailmu secara berkala.`);
            regForm.reset();
            closeModal();
            btn.innerHTML = `Kirim Aplikasi Pendaftaran <i class='bx bx-send'></i>`;
        }, 2000);
    });

    // 9. Update Footer Year Automatically
    document.getElementById('currentYear').textContent = new Date().getFullYear();

});