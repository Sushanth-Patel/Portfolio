// Disable drag on all images
        document.querySelectorAll('img').forEach(img => {
            img.setAttribute('draggable', 'false');
        });

        // Prevent accidental zooming (Ctrl + wheel, key shortcuts, gestures)
        window.addEventListener('wheel', function(e) {
            if (e.ctrlKey) {
                e.preventDefault();
            }
        }, { passive: false });

        window.addEventListener('keydown', function(e) {
            if (e.ctrlKey && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
                e.preventDefault();
            }
        });

        document.addEventListener('gesturestart', function(e) {
            e.preventDefault();
        });
