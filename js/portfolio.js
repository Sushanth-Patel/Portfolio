// ─── Mobile Menu ───
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');

        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });

        function closeMobileMenu() {
            mobileMenu.classList.remove('open');
        }

        // ─── Smooth Scroll ───
        function scrollToSection(id) {
            const section = document.getElementById(id);
            if (section) {
                const offset = 80;
                const top = section.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
            closeMobileMenu();
        }

        // ─── Fade-in Observer ───
        const fadeElements = document.querySelectorAll('.fade-in');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay) || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        fadeElements.forEach((el, index) => {
            el.dataset.delay = ((index * 80) % 400).toString();
            observer.observe(el);
        });

        // ─── Certificate Modal ───
        const certModal = document.getElementById('certModal');
        const modalCertImage = document.getElementById('modalCertImage');
        const closeModalBtn = document.getElementById('closeModalBtn');

        function openCertModal(imageSrc) {
            modalCertImage.src = imageSrc;
            certModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', modalKeyHandler);
        }

        function closeCertModal() {
            certModal.classList.remove('active');
            document.body.style.overflow = '';
            document.removeEventListener('keydown', modalKeyHandler);
        }

        certModal.addEventListener('click', function (e) {
            if (e.target === this) {
                closeCertModal();
            }
        });

        closeModalBtn.addEventListener('click', closeCertModal);

        function modalKeyHandler(e) {
            if (e.key === 'Escape') {
                closeCertModal();
                return;
            }
            if ((e.key === 'p' && (e.ctrlKey || e.metaKey)) ||
                (e.key === 's' && (e.ctrlKey || e.metaKey)) ||
                e.key === 'PrintScreen' ||
                e.key === 'F12' ||
                (e.key === 'i' && e.ctrlKey && e.shiftKey) ||
                (e.key === 'u' && e.ctrlKey)) {
                e.preventDefault();
                showProtectionAlert('This action is disabled for certificate protection.');
                return false;
            }
        }

        modalCertImage.addEventListener('contextmenu', function (e) {
            e.preventDefault();
            showProtectionAlert('Right-click is disabled for certificate protection.');
            return false;
        });

        // ─── Show protection alert ───
        function showProtectionAlert(message) {
            const alertDiv = document.createElement('div');
            alertDiv.style.cssText = `
                        position: fixed;
                        bottom: 30px;
                        left: 50%;
                        transform: translateX(-50%);
                        background: #dc2626;
                        color: white;
                        padding: 14px 28px;
                        border-radius: 12px;
                        font-size: 0.95rem;
                        font-weight: 500;
                        box-shadow: 0 8px 32px rgba(220, 38, 38, 0.3);
                        z-index: 10000;
                        max-width: 90%;
                        text-align: center;
                        font-family: 'Inter', sans-serif;
                        animation: slideUp 0.3s ease;
                    `;
            alertDiv.textContent = '🔒 ' + message;

            const style = document.createElement('style');
            style.textContent = `
                        @keyframes slideUp {
                            from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                            to { opacity: 1; transform: translateX(-50%) translateY(0); }
                        }
                    `;
            document.head.appendChild(style);
            document.body.appendChild(alertDiv);

            setTimeout(() => {
                alertDiv.style.opacity = '0';
                alertDiv.style.transition = 'opacity 0.5s ease';
                setTimeout(() => alertDiv.remove(), 500);
            }, 3000);
        }

        // ─── Global keyboard protection ───
        document.addEventListener('keydown', function (e) {
            if (!certModal.classList.contains('active')) {
                if ((e.ctrlKey && e.key === 'p') ||
                    (e.ctrlKey && e.key === 's') ||
                    e.key === 'PrintScreen' ||
                    e.key === 'F12' ||
                    (e.ctrlKey && e.shiftKey && (e.key === 'i' || e.key === 'I')) ||
                    (e.ctrlKey && e.key === 'u')) {
                    e.preventDefault();
                    if (e.key === 'PrintScreen' || e.key === 'p' || e.key === 's') {
                        showProtectionAlert('This action is disabled for certificate protection.');
                    }
                    return false;
                }
            }
        });

        // ─── Disable drag on all images ───
        document.querySelectorAll('img').forEach(img => {
            img.setAttribute('draggable', 'false');
        });

        // ─── Contact Form (Formspree) ───
        const contactForm = document.getElementById('contactForm');
        const formStatus = document.getElementById('formStatus');
        const submitBtn = document.getElementById('submitBtn');

        if (contactForm) {
            contactForm.addEventListener('submit', async function (e) {
                e.preventDefault();

                submitBtn.disabled = true;
                formStatus.textContent = 'Sending message…';
                formStatus.className = 'form-status sending';

                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);

                try {
                    const response = await fetch(contactForm.action, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(data)
                    });

                    const result = await response.json();

                    if (response.ok && result.ok) {
                        formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                        formStatus.className = 'form-status success';
                        contactForm.reset();
                    } else {
                        formStatus.textContent = result.error || 'Something went wrong. Please try again.';
                        formStatus.className = 'form-status error';
                    }
                } catch (error) {
                    formStatus.textContent = 'Network error. Please check your connection and try again.';
                    formStatus.className = 'form-status error';
                } finally {
                    submitBtn.disabled = false;
                }
            });
        }

        console.log('%c🔒 This portfolio is protected.', 'font-size: 20px; color: #16a34a; font-weight: bold;');
        console.log('%cCertificates are watermarked and protected.', 'font-size: 14px; color: #94a3b8;');
