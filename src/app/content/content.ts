export type Lang = 'en' | 'fr';

export interface RouteStep {
  name: string;
  text: string;
}

export interface Project {
  name: string;
  context: string;
  summary: string;
  points: string[];
  stack: string;
  routeLabel: string;
  route: RouteStep[];
  demo: boolean;
}

export interface Stop {
  period: string;
  title: string;
  place: string;
  points: string[];
}

export interface Content {
  nav: { work: string; experience: string; skills: string; contact: string; menu: string; theme: string; language: string; skip: string };
  hero: { role: string; intro: string; cv: string; email: string; availability: string; photoAlt: string; pause: string; play: string; honk: string; facts: string[] };
  work: { title: string; lead: string; projects: Project[]; otherTitle: string; others: { name: string; text: string; stack: string }[] };
  experience: { title: string; stops: Stop[] };
  skills: { title: string; rows: { name: string; items: string }[] };
  contact: { title: string; text: string; gmail: string; copy: string; copied: string; cv: string };
  footer: { note: string; top: string };
}

export const EMAIL = 'k.boumediene93@gmail.com';
// Opens a new message in the browser, for visitors who have no mail application.
export const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
export const LINKEDIN = 'https://www.linkedin.com/in/dev-boumediene-khalil/';
export const GITHUB = 'https://github.com/boumedienekhalil';

export const CV_FILES: Record<Lang, string> = {
  en: 'assets/cv_khalil_boumediene_ANG.pdf',
  fr: 'assets/cv_khalil_boumediene_FR.pdf'
};

export const CONTENT: Record<Lang, Content> = {
  en: {
    nav: { work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact', menu: 'Menu', theme: 'Switch between light and dark', language: 'Voir le site en français', skip: 'Skip to content' },
    hero: {
      role: 'Java / Spring Boot software engineer, with Angular on the front end',
      intro: 'I build the software that keeps trucks, stock and invoices moving. More than 1,000 people across 3 subsidiaries use the transport system I develop.',
      cv: 'Download my resume',
      email: 'Email me',
      availability: 'Based in Algeria, open to remote work and relocation',
      photoAlt: 'Portrait of Khalil Boumediene',
      pause: 'Pause the animation',
      play: 'Play the animation',
      honk: 'Show a fact about my work',
      facts: ['Click me!', '1,000+ people use my work', '3 subsidiaries, one system', '50+ reports delivered', 'Nearly 6 years on the road']
    },
    work: {
      title: 'Two systems people work with every day',
      lead: 'One runs a transport company. The other is a product I created and installed myself.',
      projects: [
        {
          name: 'Transport management system',
          context: 'LOGITRANS, in production for 3 subsidiaries',
          summary: 'The application that follows a shipment from the first quote to the paid invoice.',
          points: [
            'Customer and carrier portals, with online quote requests',
            'Access control with 30 profiles by entity, department and level',
            'A mobile web app that lets drivers report a breakdown, even offline',
            'Dashboards that bring the subsidiaries together'
          ],
          stack: 'Java, Spring, Hibernate, JSF, PrimeFaces, SQL Server, JasperReports',
          routeLabel: 'Steps covered by the system',
          route: [
            { name: 'Quote', text: 'The customer asks for a price online, and the sales team answers in the same place.' },
            { name: 'Contract', text: 'Agreed prices and conditions stay in one contract that every department can rely on.' },
            { name: 'Dispatch', text: 'The team assigns a truck and a driver, from the company fleet or a chartered carrier.' },
            { name: 'Trip', text: 'Each step of the trip is followed, including breakdowns the driver reports from the road.' },
            { name: 'Invoice', text: 'The trip is priced and invoiced, then the payment is tracked until it arrives.' }
          ],
          demo: false
        },
        {
          name: 'Inventory and sales software',
          context: 'My own product, installed at its first customer',
          summary: 'A complete shop application, from receiving goods to the printed receipt.',
          points: [
            'Purchasing, stock, point of sale, VAT invoicing and customer credit',
            'Stock locking and gap-free numbering, so figures stay right',
            'French, English and Arabic, including right-to-left screens',
            'Windows installer, signed licenses and automatic backups'
          ],
          stack: 'Java 17, Spring Boot, Angular, MySQL, Flyway, JWT, JUnit 5',
          routeLabel: 'Steps covered by the software',
          route: [
            { name: 'Purchase', text: 'Goods come in by scanning barcodes or importing an Excel file, never one by one.' },
            { name: 'Stock', text: 'Quantities update at once, and locking prevents two sales from taking the last item.' },
            { name: 'Sale', text: 'The cashier sells by barcode or keyboard, for cash or on customer credit.' },
            { name: 'Invoice', text: 'The invoice takes the next number, with no gap, and is ready to print with VAT.' }
          ],
          demo: true
        }
      ],
      otherTitle: 'Also delivered',
      others: [
        { name: 'Corporate website', text: 'A trilingual site for LOGITRANS with quote requests, job openings and content administration.', stack: 'Angular, Tailwind CSS, Spring Boot 3' },
        { name: 'Management reporting', text: 'More than 50 financial and operational reports for senior management.', stack: 'JasperReports, SSRS, SQL Server' },
        { name: 'Partner APIs', text: 'Secure REST APIs that share transport data with external partners.', stack: 'Spring Boot, Spring Security, JWT' }
      ]
    },
    experience: {
      title: 'The road so far',
      stops: [
        {
          period: 'June 2022 to today',
          title: 'Software Engineer',
          place: 'LOGITRANS, Algiers',
          points: [
            'Develop the transport management system: chartering, operations, invoicing, accounting and maintenance.',
            'Build REST APIs, JWT authentication with refresh tokens and OTP, and Angular interfaces.',
            'Automate testing and deployments with Docker, GitHub Actions and SonarQube.',
            'Mentor junior developers, and train users on each new module.'
          ]
        },
        {
          period: 'January 2021 to June 2022',
          title: 'Junior Web Developer',
          place: 'LOGITRANS, Algiers',
          points: [
            'Developed internal management tools with Spring Boot and Flutter.',
            'Set up an SSRS platform that centralizes management reports.',
            'Optimized long-running SQL queries and automated MySQL backups.'
          ]
        },
        { period: '2016 to 2019', title: 'Master’s degree in Software Engineering', place: 'Saad Dahlab University, Blida', points: [] },
        { period: '2013 to 2016', title: 'Bachelor’s degree in Computer Science', place: 'Saad Dahlab University, Blida', points: [] }
      ]
    },
    skills: {
      title: 'What I work with',
      rows: [
        { name: 'Backend', items: 'Java 17, Spring Boot, Spring MVC, Spring Security, JPA/Hibernate, REST APIs, JWT, OAuth2' },
        { name: 'Frontend', items: 'Angular, TypeScript, JavaScript, HTML/CSS, Tailwind CSS, JSF, PrimeFaces, Flutter' },
        { name: 'Data and reporting', items: 'SQL Server, MySQL, Flyway, JasperReports, SSRS, TIBCO BusinessWorks' },
        { name: 'DevOps and quality', items: 'Docker, GitHub Actions, SonarQube, JUnit 5, Mockito, Swagger, Git, SVN' },
        { name: 'Languages', items: 'Arabic (native), French (professional), English (fluent)' }
      ]
    },
    contact: {
      title: 'Have a project or a role in mind?',
      text: 'Write to me directly. I read every message.',
      gmail: 'Write with Gmail',
      copy: 'Copy address',
      copied: 'Address copied',
      cv: 'Download my resume'
    },
    footer: { note: 'Designed and built by Khalil Boumediene with Angular.', top: 'Back to top' }
  },
  fr: {
    nav: { work: 'Projets', experience: 'Parcours', skills: 'Compétences', contact: 'Contact', menu: 'Menu', theme: 'Passer du mode clair au mode sombre', language: 'View this site in English', skip: 'Aller au contenu' },
    hero: {
      role: 'Ingénieur logiciel Java / Spring Boot, avec Angular côté interface',
      intro: 'Je développe les logiciels qui font avancer les camions, les stocks et les factures. Plus de 1 000 personnes dans 3 filiales utilisent le système de transport que je développe.',
      cv: 'Télécharger mon CV',
      email: 'M’écrire',
      availability: 'Basé en Algérie, ouvert au télétravail et à la relocalisation',
      photoAlt: 'Portrait de Khalil Boumediene',
      pause: 'Mettre l’animation en pause',
      play: 'Relancer l’animation',
      honk: 'Afficher un chiffre sur mon travail',
      facts: ['Cliquez-moi !', 'Plus de 1 000 utilisateurs', '3 filiales, un seul système', 'Plus de 50 rapports livrés', 'Près de 6 ans de route']
    },
    work: {
      title: 'Deux systèmes utilisés au quotidien',
      lead: 'L’un fait tourner une entreprise de transport. L’autre est un produit que j’ai créé et installé moi-même.',
      projects: [
        {
          name: 'Système de gestion du transport',
          context: 'LOGITRANS, en production dans 3 filiales',
          summary: 'L’application qui suit un transport, du premier devis à la facture payée.',
          points: [
            'Portails client et transporteur, avec demandes de devis en ligne',
            'Droits d’accès : 30 profils par entité, service et niveau',
            'Application web mobile pour signaler une panne, même hors connexion',
            'Tableaux de bord qui réunissent les filiales'
          ],
          stack: 'Java, Spring, Hibernate, JSF, PrimeFaces, SQL Server, JasperReports',
          routeLabel: 'Étapes couvertes par le système',
          route: [
            { name: 'Devis', text: 'Le client demande un prix en ligne, et le commercial lui répond au même endroit.' },
            { name: 'Contrat', text: 'Les prix et conditions convenus restent dans un contrat partagé par tous les services.' },
            { name: 'Affectation', text: 'L’équipe choisit un camion et un chauffeur, de la flotte ou d’un transporteur affrété.' },
            { name: 'Trajet', text: 'Chaque étape est suivie, y compris les pannes que le chauffeur signale sur la route.' },
            { name: 'Facture', text: 'Le transport est tarifé et facturé, puis le paiement est suivi jusqu’à son arrivée.' }
          ],
          demo: false
        },
        {
          name: 'Logiciel de gestion de stock et de vente',
          context: 'Mon propre produit, installé chez un premier client',
          summary: 'Une application de magasin complète, de la réception des articles au ticket imprimé.',
          points: [
            'Achats, stock, caisse, facturation avec TVA et crédits clients',
            'Verrouillage du stock et numérotation sans trou, pour des chiffres justes',
            'Français, anglais et arabe, avec affichage de droite à gauche',
            'Installateur Windows, licence signée et sauvegarde automatique'
          ],
          stack: 'Java 17, Spring Boot, Angular, MySQL, Flyway, JWT, JUnit 5',
          routeLabel: 'Étapes couvertes par le logiciel',
          route: [
            { name: 'Achat', text: 'Les articles entrent par lecture de codes-barres ou import Excel, jamais un par un.' },
            { name: 'Stock', text: 'Les quantités changent aussitôt, et le verrouillage évite de vendre deux fois le dernier article.' },
            { name: 'Vente', text: 'Le caissier vend au code-barres ou au clavier, au comptant ou à crédit.' },
            { name: 'Facture', text: 'La facture prend le numéro suivant, sans trou, prête à imprimer avec la TVA.' }
          ],
          demo: true
        }
      ],
      otherTitle: 'Également réalisés',
      others: [
        { name: 'Site institutionnel', text: 'Un site trilingue pour LOGITRANS : demandes de devis, offres d’emploi et administration du contenu.', stack: 'Angular, Tailwind CSS, Spring Boot 3' },
        { name: 'Rapports de direction', text: 'Plus de 50 rapports financiers et opérationnels pour la direction.', stack: 'JasperReports, SSRS, SQL Server' },
        { name: 'API partenaires', text: 'Des API REST sécurisées qui partagent les données de transport avec des partenaires externes.', stack: 'Spring Boot, Spring Security, JWT' }
      ]
    },
    experience: {
      title: 'Le chemin parcouru',
      stops: [
        {
          period: 'Juin 2022 à aujourd’hui',
          title: 'Ingénieur logiciel',
          place: 'LOGITRANS, Alger',
          points: [
            'Développement du système de gestion du transport : affrètement, exploitation, facturation, comptabilité et maintenance.',
            'Développement d’API REST, d’une authentification JWT avec refresh tokens et OTP, et d’interfaces Angular.',
            'Automatisation des tests et des déploiements avec Docker, GitHub Actions et SonarQube.',
            'Encadrement de développeurs juniors et formation des utilisateurs à chaque nouveau module.'
          ]
        },
        {
          period: 'Janvier 2021 à juin 2022',
          title: 'Développeur web junior',
          place: 'LOGITRANS, Alger',
          points: [
            'Développement d’outils internes de gestion avec Spring Boot et Flutter.',
            'Mise en place d’une plateforme SSRS qui centralise les rapports de la direction.',
            'Optimisation de requêtes SQL longues et automatisation des sauvegardes MySQL.'
          ]
        },
        { period: '2016 à 2019', title: 'Master en génie logiciel', place: 'Université Saad Dahlab, Blida', points: [] },
        { period: '2013 à 2016', title: 'Licence en informatique', place: 'Université Saad Dahlab, Blida', points: [] }
      ]
    },
    skills: {
      title: 'Mes outils de travail',
      rows: [
        { name: 'Backend', items: 'Java 17, Spring Boot, Spring MVC, Spring Security, JPA/Hibernate, API REST, JWT, OAuth2' },
        { name: 'Frontend', items: 'Angular, TypeScript, JavaScript, HTML/CSS, Tailwind CSS, JSF, PrimeFaces, Flutter' },
        { name: 'Données et reporting', items: 'SQL Server, MySQL, Flyway, JasperReports, SSRS, TIBCO BusinessWorks' },
        { name: 'DevOps et qualité', items: 'Docker, GitHub Actions, SonarQube, JUnit 5, Mockito, Swagger, Git, SVN' },
        { name: 'Langues', items: 'Arabe (maternelle), français (professionnel), anglais (courant)' }
      ]
    },
    contact: {
      title: 'Un projet ou un poste à me proposer ?',
      text: 'Écrivez-moi directement. Je lis tous les messages.',
      gmail: 'Écrire avec Gmail',
      copy: 'Copier l’adresse',
      copied: 'Adresse copiée',
      cv: 'Télécharger mon CV'
    },
    footer: { note: 'Conçu et développé par Khalil Boumediene avec Angular.', top: 'Haut de page' }
  }
};
