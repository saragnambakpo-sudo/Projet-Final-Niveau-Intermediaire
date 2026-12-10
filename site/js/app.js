/**
 * Sara.Dev - Portfolio JavaScript Actions
 * Année : 2026
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. GESTION DE LA FERMETURE AUTOMATIQUE DU MENU MOBILE
    // Si l'utilisateur clique sur un lien du menu mobile, le menu se referme tout seul
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle && menuToggle.checked) {
                menuToggle.checked = false; // Décoche la case pour replier le menu
            }
        });
    });

    // 2. EFFET ANIMATION AU SURVOL DES CARTES (COMPÉTENCES & PROJETS)
    const cards = document.querySelectorAll('.value-card, .skills-card, .project-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = '';
                entry.target.style.transition = '';
                observer.unobserve(entry.target); // On arrête d'observer une fois animé
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        // On prépare le style initial proprement en JS pour ne pas casser le site si le JS est désactivé
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        cardObserver.observe(card);
    });

    // 3. VALIDATION CLIENT DU FORMULAIRE DE CONTACT
    // (Uniquement si on est sur la page contact)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Ici, on pourra bloquer l'envoi par défaut 
            // e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            
            if (name === "" || email === "") {
                e.preventDefault();
                alert("Veuillez remplir tous les champs obligatoires.");
            } else {
                console.log(`Message envoyé avec succès par ${name} !`);
            }
        });
    }
});

// Applique le thème au body et le sauvegarde dans localStorage
function appliquerTheme(theme){
    document.body.classList.remove('jour','nuit');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);

    // on change le bouton selon le texte
    var bouton = document.getElementById('b1');
    if(bouton){
        if(theme === 'nuit'){
        bouton.textContent = 'Mode Éclairé';
    }else{
        bouton.textContent = 'Mode Sombre';
    }
    }
}

function basculerTheme(){
    // Si on est déjà en nuit, on passe en jour
    var actuel = localStorage.getItem('theme')
    if(actuel === 'jour'){
        appliquerTheme('nuit');
    }else{
        appliquerTheme('jour');
    }
}

// Fonction d'initialisation appelée au chargement (onload)
function initialiser() {
    // 1. Restauration du thème
    var themeSauvegarde = localStorage.getItem('theme');
    if (themeSauvegarde) {
        appliquerTheme(themeSauvegarde);
    }
}

