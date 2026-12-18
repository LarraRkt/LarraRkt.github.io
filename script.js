// =====================================================================
// JAVASCRIPT : PROJETS, MAQUETTES VISUELLES, MODALE & CONTACT
// ===================================================================== 

const projectsData = [
    {
        id: 'soatoavina',
        category: 'mobile',
        badge: 'Application Mobile • React Native',
        title: 'SOATOAVINA',
        shortDesc: 'Application mobile multilingue dédiée à la préservation et à la transmission des valeurs, traditions et richesses culturelles malagasy.',
        fullDesc: 'SOATOAVINA est un projet académique réalisé en groupe. Cette application mobile a pour objectif de faire découvrir et transmettre les valeurs et traditions malagasy. Elle propose une expérience multilingue en malagasy et en anglais, avec plusieurs fonctionnalités culturelles : des contes traditionnels (Angano) accompagnés d’un lecteur vocal pour écouter les histoires, un dictionnaire de Soatoavina, une collection de proverbes malagasy (Ohabolana) ainsi qu’un chatbot capable de répondre en malagasy et en malagasy. J’ai principalement contribué au développement de l’interface Front-End avec React Native.',
        highlights: [
            'Interface mobile développée avec React Native dans le cadre d’un projet académique en équipe',
            'Contes malagasy avec lecteur vocal pour écouter les histoires',
            'Dictionnaire de Soatoavina et collection de proverbes traditionnels (Ohabolana)',
            'Application multilingue malagasy / anglais et chatbot interactif en malagasy / anglais',
            'Contribution au développement et à l’intégration des interfaces Front-End'
        ],
        techs: ['React Native', 'Python'],
        accentBg: 'bg-accent',
        mockupType: 'mobile',
        shotAspect: 'aspect-[4/5]',
        screenshots: [
            'image/SOATOAVINA/ecran0.jpg',
            'image/SOATOAVINA/ecran1.jpg',
            'image/SOATOAVINA/ecran2.jpg',
            'image/SOATOAVINA/ecran3.jpg',
            'image/SOATOAVINA/ecran4.jpg',
            'image/SOATOAVINA/ecran5.jpg',
            'image/SOATOAVINA/ecran6.jpg',
            'image/SOATOAVINA/ecran7.jpg',
            'image/SOATOAVINA/ecran8.jpg',
            'image/SOATOAVINA/ecran9.jpg',
        ]
    },
    {
        id: 'extensia',
        category: 'web',
        badge: 'Site Web & Back-Office • React',
        title: 'EXTENSIA PARTNER',
        shortDesc: 'Développement d’un site web et d’une application Back-Office pour une entreprise spécialisée dans l’externalisation de services.',
        fullDesc: 'EXTENSIA PARTNER est un projet web comprenant un site vitrine et une application Back-Office destinée à la gestion des activités de l’entreprise. J’ai contribué au développement Front-End avec React et Tailwind CSS, ainsi qu’à l’intégration des API avec Fetch API pour assurer la communication entre l’interface utilisateur et le Back-End.',
        highlights: [
            'Développement et intégration des interfaces Front-End avec React et Tailwind CSS',
            'Conception d’interfaces adaptées aux besoins du site web et du Back-Office',
            'Intégration des API avec Fetch API pour communiquer avec le Back-End',
            'Collaboration à la réalisation d’une solution web destinée aux activités de l’entreprise'
        ],
        techs: ['React', 'Tailwind CSS', 'Laravel', 'Fetch API'],
        accentBg: 'bg-accentSoft',
        mockupType: 'webapp',
        shotAspect: 'aspect-[16/10]',
        projectUrl: 'https://www.extensia-partner.com/',
        screenshots: [
            'image/EXTENSIA/1.png',
            'image/EXTENSIA/2.png',
            'image/EXTENSIA/3.png',
            'image/EXTENSIA/4.png',
            'image/EXTENSIA/5.png',
            'image/EXTENSIA/6.png',
            'image/EXTENSIA/7.png',
            'image/EXTENSIA/8.png',
        ]
    },
    {
        id: 'stimmobilier',
        category: 'web',
        badge: 'Plateforme Web • React',
        title: 'ST-IMMO TRAVEL',
        shortDesc: 'Plateforme web de gestion multi-hôtels développée pour centraliser et faciliter la gestion des activités de l’entreprise.',
        fullDesc: 'ST-IMMO TRAVEL est une plateforme web de gestion multi-hôtels développée pour répondre aux besoins de l’entreprise. J’ai participé au développement de la partie Front-End avec React et Tailwind CSS, ainsi qu’à l’intégration des API avec Fetch API pour connecter les interfaces du Back-Office aux services du Back-End.',
        highlights: [
            'Développement des interfaces Front-End avec React et Tailwind CSS',
            'Participation à la conception d’une interface de gestion multi-hôtels',
            'Intégration des API avec Fetch API pour assurer les échanges entre Front-End et Back-End',
            'Collaboration au développement de l’application Back-Office de l’entreprise'
        ],
        techs: ['React', 'Tailwind CSS', 'Laravel', 'Fetch API'],
        accentBg: 'bg-white',
        mockupType: 'realestate',
        shotAspect: 'aspect-[16/10]',
        projectUrl: 'https://stimmotravel.com/',
        screenshots: [
            'image/STIMMO/1.png',
            'image/STIMMO/2.jpeg',
            'image/STIMMO/3.jpeg',
            'image/STIMMO/4.png',
            'image/STIMMO/5.jpeg',
            'image/STIMMO/6.jpeg',
            'image/STIMMO/7.jpeg',
        ]
    }
];


// 2. Générateur d'aperçu visuel éditorial pour chaque projet
function buildProjectMockupSVG(type) {
   if (type === 'mobile') {
       // Maquette téléphone Soatoavina
       return `
           <div class="w-full h-full bg-accentSoft flex items-center justify-center p-4 relative">
                <img src="image/SOATOAVINA/ecran0.jpg" alt="SOATOAVINA" class="mt-28"/>
           </div>
       `;
   }
   if (type === 'webapp') {
       // Maquette navigateur Extensia
       return `
           <div class="w-full h-full bg-accent flex items-center justify-center p-5 relative">
                <img src="image/EXTENSIA/site.png" alt="Extensia" class="wigth-full"/>
           </div>
       `;
   }
   // Maquette navigateur ST Immobilier (Nosy Be)
   return `
       <div class="w-full h-full bg-paper flex items-center justify-center p-5 relative">
             <img src="image/STIMMO/1.png" alt="ST IMMOBILIER" class="width-full"/>
       </div>
   `;
}

// 3. Rendu dynamique des cartes projets
function renderProjects(filter = 'all') {
   const grid = document.getElementById('projects-grid');
   grid.innerHTML = '';

   const list = filter === 'all'
       ? projectsData
       : projectsData.filter(p => p.category === filter);

   list.forEach((project, idx) => {
       const card = document.createElement('article');
       card.className = 'bg-white neo-card rounded-[28px] overflow-hidden flex flex-col justify-between';

       card.innerHTML = `
       <div>
           <!-- Aperçu visuel supérieur -->
           <div class="h-44 border-b-[1.5px] border-ink relative overflow-hidden">
               ${buildProjectMockupSVG(project.mockupType)}
               <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white neo-border font-mono font-bold text-[10px] text-ink">
                   0${idx + 1}
               </span>
           </div>
   
           <!-- Détails du projet -->
           <div class="p-6 sm:p-7">
               <span class="inline-block px-3 py-1 rounded-full ${project.accentBg} neo-border font-mono font-semibold text-[11px] text-ink mb-3">
                   ${project.badge}
               </span>
   
               <h3 class="font-display font-extrabold text-2xl text-ink mb-2.5">
                   ${project.title}
               </h3>
   
               <p class="text-inkMuted text-xs sm:text-sm leading-relaxed mb-5">
                   ${project.shortDesc}
               </p>
   
               <!-- Technologies utilisées -->
               <div class="flex flex-wrap gap-1.5">
                   ${project.techs.map(t => `
                       <span class="px-3 py-1 rounded-full bg-paper border border-ink/25 font-mono text-[11px] font-medium text-ink">
                           ${t}
                       </span>
                   `).join('')}
               </div>
           </div>
       </div>
   
       <!-- Pied de carte avec bouton pilule -->
       <div class="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between gap-3">
           <button type="button" onclick="openProjectModal('${project.id}')"
               class="flex-1 neo-pill-btn bg-ink text-white text-xs font-bold py-3 px-5 rounded-full inline-flex items-center justify-center gap-2">
               <span>Découvrir le projet</span>
           </button>
       </div>
   `;

       grid.appendChild(card);
   });
}

function filterProjects(category) {
   document.querySelectorAll('.filter-btn').forEach(btn => {
       if (btn.dataset.filter === category) {
           btn.classList.remove('bg-white', 'text-ink');
           btn.classList.add('bg-ink', 'text-white');
       } else {
           btn.classList.remove('bg-ink', 'text-white');
           btn.classList.add('bg-white', 'text-ink');
       }
   });
   renderProjects(category);
}

// 4. Modale de détails d'un projet
function missingShot(n) {
   const d = document.createElement('div');
   d.className = 'w-full h-full flex flex-col items-center justify-center gap-2 bg-paper text-center p-6';
   d.innerHTML = '<span class="px-3 py-1 rounded-full bg-accent neo-border font-mono font-bold text-[11px]">Capture ' + n + '</span><span class="text-xs text-inkMuted">Capture à venir</span>';
   return d;
}

let carouselIndex = 0;
let carouselCount = 0;

function buildCarousel(project) {
   const viewport = document.getElementById('carousel-viewport');
   const track = document.getElementById('carousel-track');
   const dots = document.getElementById('carousel-dots');
   const shots = project.screenshots || [];

   viewport.className = 'relative w-full ' + (project.shotAspect || 'aspect-[4/3]') + ' overflow-hidden neo-border rounded-2xl bg-white';
   carouselIndex = 0;
   track.style.transform = 'translateX(0%)';

   if (shots.length === 0) {
       carouselCount = 1;
       track.innerHTML = `<div class="w-full h-full shrink-0">${buildProjectMockupSVG(project.mockupType)}</div>`;
       dots.innerHTML = '';
   } else {
       carouselCount = shots.length;
       track.innerHTML = shots.map((src, i) => `
           <div class="w-full h-full shrink-0 flex items-center justify-center bg-paper">
               <img src="${src}" alt="Capture ${i + 1} du projet ${project.title}" loading="lazy"
                    class="w-full h-full object-contain"
                    onerror="this.replaceWith(missingShot(${i + 1}))">
           </div>
       `).join('');
       dots.innerHTML = shots.map((_, i) => `
           <button type="button" aria-label="Capture ${i + 1}" onclick="goToSlide(${i})"
               class="carousel-dot w-2.5 h-2.5 rounded-full border border-ink bg-white transition-colors"></button>
       `).join('');
   }

   const multi = carouselCount > 1;
   ['carousel-prev', 'carousel-next', 'carousel-counter'].forEach(id => {
       document.getElementById(id).classList.toggle('hidden', !multi);
   });
   updateCarousel();
}

function updateCarousel() {
   document.getElementById('carousel-track').style.transform = `translateX(-${carouselIndex * 100}%)`;
   document.getElementById('carousel-counter').textContent = (carouselIndex + 1) + ' / ' + carouselCount;
   document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
       dot.classList.toggle('bg-ink', i === carouselIndex);
       dot.classList.toggle('bg-white', i !== carouselIndex);
   });
}

function goToSlide(i) {
   if (!carouselCount) return;
   carouselIndex = (i + carouselCount) % carouselCount;
   updateCarousel();
}
function nextSlide() { goToSlide(carouselIndex + 1); }
function prevSlide() { goToSlide(carouselIndex - 1); }

// Défilement au doigt (mobile)
(function () {
   const vp = document.getElementById('carousel-viewport');
   let startX = null;
   vp.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
   vp.addEventListener('touchend', e => {
       if (startX === null) return;
       const dx = e.changedTouches[0].clientX - startX;
       if (Math.abs(dx) > 40) { dx < 0 ? nextSlide() : prevSlide(); }
       startX = null;
   });
})();

function openProjectModal(projectId) {
   const project = projectsData.find(p => p.id === projectId);
   if (!project) return;

   document.getElementById('modal-badge').textContent = project.badge;
   document.getElementById('modal-title').textContent = project.title;
   document.getElementById('modal-description').textContent = project.fullDesc;

   document.getElementById('modal-highlights').innerHTML = project.highlights.map(item => `
       <li class="flex items-start gap-2.5">
           <span class="w-4 h-4 rounded-full bg-accent neo-border flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">✓</span>
           <span>${item}</span>
       </li>
   `).join('');

   document.getElementById('modal-techs').innerHTML = project.techs.map(t => `
       <span class="px-3 py-1 rounded-full bg-paper neo-border font-mono font-semibold text-xs text-ink">${t}</span>
   `).join('');

   buildCarousel(project);

   const modal = document.getElementById('project-modal');
   modal.classList.remove('hidden');
   document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
   document.getElementById('project-modal').classList.add('hidden');
   document.body.style.overflow = '';
}

document.getElementById('project-modal').addEventListener('click', (e) => {
   if (e.target.id === 'project-modal') closeProjectModal();
});
document.addEventListener('keydown', (e) => {
   if (document.getElementById('project-modal').classList.contains('hidden')) return;
   if (e.key === 'Escape') closeProjectModal();
   if (e.key === 'ArrowRight') nextSlide();
   if (e.key === 'ArrowLeft') prevSlide();
});

// 5. Toast & Copie d'adresse e-mail
function showToast(msg) {
   const toast = document.getElementById('toast');
   document.getElementById('toast-message').textContent = msg;
   toast.classList.remove('hidden');
   toast.classList.add('flex');
   setTimeout(() => {
       toast.classList.add('hidden');
       toast.classList.remove('flex');
   }, 3400);
}

function copyEmail() {
   const temp = document.createElement('input');
   temp.value = 'larrarak270@gmail.com';
   document.body.appendChild(temp);
   temp.select();
   try {
       document.execCommand('copy');
       showToast('E-mail copié : larrarak270@gmail.com');
   } catch (err) {
       showToast('Impossible de copier l’adresse');
   }
   document.body.removeChild(temp);
}

// 6. Menu Mobile
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
mobileMenu.querySelectorAll('a').forEach(a => {
   a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Initialisation
window.onload = function() {
   renderProjects('all');
};
