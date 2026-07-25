// Document Ready Layer Execution
document.addEventListener("DOMContentLoaded", () => {
    
    // Smooth Scrolling Engine With Static Height Offset Fix
    const navLinks = document.querySelectorAll('.nav-link, .nav-btn, .hero-actions .btn');
    
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Check mapping if it's an internal id reference
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navbarHeight = 80;
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Fluid Scroll Driven Reveal Framework
    const structuralSections = document.querySelectorAll("section");

    // Initialize clean fading layouts early
    structuralSections.forEach(section => {
        if (section.id !== 'home') { // Hero section standard loading preserve
            section.style.opacity = "0";
            section.style.transform = "translateY(30px)";
            section.style.transition = "opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
        }
    });

    const activeScrollAnimation = () => {
        structuralSections.forEach(section => {
            if (section.id !== 'home') {
                const sectionTop = section.getBoundingClientRect().top;
                const windowTriggerPoint = window.innerHeight / 1.15;

                if (sectionTop < windowTriggerPoint) {
                    section.style.opacity = "1";
                    section.style.transform = "translateY(0)";
                }
            }
        });
    };

    // Execute monitoring operations active
    window.addEventListener("scroll", activeScrollAnimation);
    activeScrollAnimation(); // Initial state catch layout check

    // True High-Performance Typewriter Sub-System 
    const designRoles = ["Python Developer", "Django Backend Developer", "Web Developer"];
    let activeRoleIdx = 0;
    let charIdx = 0;
    let typingDirectionToggle = false;
    const targetDisplayDOM = document.querySelector(".dynamic-role");
    
    // Configuration timing matrix
    const speedTyping = 100;
    const speedErasing = 50;
    const holdDuration = 1500;

    function typewriterEngine() {
        const fullTextString = designRoles[activeRoleIdx];

        if (!typingDirectionToggle) {
            // Typing action processing state
            targetDisplayDOM.textContent = fullTextString.substring(0, charIdx + 1);
            charIdx++;

            if (charIdx === fullTextString.length) {
                typingDirectionToggle = true;
                setTimeout(typewriterEngine, holdDuration);
                return;
            }
        } else {
            // Erasing state tracking execution
            targetDisplayDOM.textContent = fullTextString.substring(0, charIdx - 1);
            charIdx--;

            if (charIdx === 0) {
                typingDirectionToggle = false;
                activeRoleIdx = (activeRoleIdx + 1) % designRoles.length;
            }
        }

        setTimeout(typewriterEngine, typingDirectionToggle ? speedErasing : speedTyping);
    }

    if (targetDisplayDOM) {
        // Kickstart the text layout system lifecycle
        setTimeout(typewriterEngine, 500);
    }
});
