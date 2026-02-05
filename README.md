\# Membre

\- Ali BOUKKOURI
\- Sylvain POLY
\- Simon RIERA
\- Wassim BEDIDI

\# TimeTravel Agency



Site vitrine premium et futuriste pour une \*\*agence de voyage temporel\*\* fictive : découvrez 3 époques, échangez avec un assistant conversationnel \*\*alimenté par Mistral AI\*\*, et (optionnellement) envoyez une demande de réservation.  

Le projet met l’accent sur une UI soignée, des cards interactives, et un chargement optimisé des médias (images/vidéos).



---



\## Technologies utilisées



\- \*\*Next.js\*\* (App Router) + \*\*React\*\*

\- \*\*TypeScript\*\*

\- \*\*Tailwind CSS\*\*

\- \*\*shadcn/ui\*\* (composants UI)

\- \*\*Lucide Icons\*\* (icônes)

\- \*\*localStorage\*\* (persistance des URLs médias / réglages)

\- \*\*Mistral AI API\*\* (chatbot / assistant conversationnel)



---



\## Features implémentées



\### Page d’accueil

\- \*\*Hero\*\* plein écran :

&nbsp; - Vidéo de fond optionnelle (muted / loop / playsInline)

&nbsp; - Fallback en gradient animé / image si la vidéo n’est pas disponible

&nbsp; - CTA vers \*\*Destinations\*\* + \*\*Assistant IA\*\*

\- Présentation de l’agence :

&nbsp; - Bénéfices (Sécurité, Guides experts, Itinéraires personnalisés)

&nbsp; - Mini “stats” (ex : 3 époques, 24/7, immersion)

\- Footer (liens, mentions, placeholders)



\### Galerie des destinations

\- \*\*3 cards interactives\*\* :

&nbsp; - Préhistoire, Moyen Âge, Futur (2200+)

\- Chaque card :

&nbsp; - Image hero intégrée (par destination)

&nbsp; - Infos : tagline, durée suggérée, niveau de risque

&nbsp; - Effets hover (glow + lift)

\- Modal “Détails” (Dialog) :

&nbsp; - Galerie d’images / carousel (lazy load)

&nbsp; - Vidéo optionnelle dans la galerie

&nbsp; - “À ne pas manquer” + “Conseils”

&nbsp; - Bouton pour envoyer une question pré-remplie à l’assistant



\### Assistant conversationnel (Chatbot) — Mistral AI

\- Widget chatbot intégré :

&nbsp; - Historique messages + bulles user/assistant

&nbsp; - Indicateur “typing”, état vide, gestion d’erreurs simple

\- Recommandations personnalisées (exemples) :

&nbsp; - Budget, durée, tolérance au risque

\- FAQ automatisée :

&nbsp; - Accordion + bouton “Demander à l’IA”

\- \*\*Intégration API Mistral\*\* :

&nbsp; - Appels côté serveur (route API Next.js) recommandés pour protéger la clé

&nbsp; - Possibilité de streaming (selon votre implémentation)



\### Formulaire de réservation (optionnel)

\- Formulaire :

&nbsp; - Destination + dates + nombre de voyageurs + email

&nbsp; - Validation inline + submit désactivé si invalide

\- Confirmation :

&nbsp; - Dialog avec récapitulatif de la demande



\### Médias (Imgur) + optimisation

\- Panneau “Content/Admin” pour coller \*\*3 URLs Imgur\*\* (images hero)

&nbsp; - Persistance via \*\*localStorage\*\*

&nbsp; - Validation URL + fallback placeholders

&nbsp; - Bouton “Reset” (retour aux valeurs par défaut)

\- Vidéos : en background du hero (si activé) ou dans la galerie destination

\- Performance :

&nbsp; - Lazy loading des images

&nbsp; - Skeleton loaders + containers à ratio fixe (réduction du CLS)

&nbsp; - Chargement différé des médias lourds (uniquement quand la modal s’ouvre)



---



\## Outils IA utilisés (transparence)



\- \*\*Mistral AI\*\* : modèle utilisé pour l’assistant conversationnel (chatbot)

\- \*\*v0.dev\*\* : génération/scaffolding UI (sections \& composants)

\- \*\*ChatGPT\*\* : cadrage fonctionnel, rédaction, structuration



---



\## Instructions d’installation



> Si le projet suit une structure Next.js standard, les commandes ci-dessous fonctionnent.



\### Liens

\- https://v0-time-travel-agency-website-eta.vercel.app/



