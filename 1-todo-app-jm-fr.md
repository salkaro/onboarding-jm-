# Application Todo

## Exemple
- https://todo.salkaro.com/
- Votre application n'a pas besoin d'avoir toutes ces fonctionnalités

## Stack Technique
- NextJS ([NextJS](https://nextjs.org/))
- ChakraUI pour la bibliothèque UI ([ChakraUI](https://chakra-ui.com/))
- Lucide Icons ([Lucide Icons](https://lucide.dev/))

## Étape 1
- Créer un dépôt GitHub dans l'organisation Salkaro appelé **onboarding-jm**
- Cloner le dépôt
- Créer une application NextJS appelée **todo**
- Lors de l'installation, il vous demandera vos préférences, sélectionnez custom et appuyez simplement sur entrée
  (bizarrement c'est différent du défaut, je ne sais pas pourquoi)

**Note:** Si vous voyez une erreur dans layout.tsx à propos de "./globals.css" qui n'est pas défini ou introuvable, ignorez-la simplement, l'application devrait fonctionner correctement

## Étape 2 (Implémentation & Exigences)
- 5 notes maximum (Titre, description et date)
- Les notes doivent persister après le rechargement de la page ou la fermeture de l'onglet
  - Indice: Explorez la différence entre **localStorage** et **sessionStorage**
- Les notes doivent pouvoir être supprimées
- Filtres: Titre, description et date

## Étape 3
- Exécuter `npm run build`, si des erreurs apparaissent alors les corriger
- Pousser la mise à jour pour révision
- Après la révision de Nick, passer à l'**Étape 4**

## Étape 4
- Sous src créer un dossier appelé **components**, créer deux fichiers **theme-provider.tsx** et **theme-toggle.tsx** puis sous **src/app** créer un fichier appelé **providers.tsx**
- Vous devez maintenant implémenter un bouton pour basculer le thème entre clair et sombre. Le bouton de basculement de thème doit être une icône de Lucide Icons
  - Indice: Vous devrez installer **next-themes**

## Étape 5 (Composants Statiques, Client & Serveur)

Vous avez peut-être remarqué que certains de vos fichiers nécessitent "use client" en haut, voici pourquoi.

### Statique
- Les composants statiques sont du texte brut comme `<p>Hello World!</p>` qui sont compilés lors du build et ne changent pas pendant l'exécution

### Client
- Les composants client nécessitent des fonctionnalités JavaScript comme un `<button>Click Me!</button>`

### Serveur
- Les composants serveur qui s'exécutent côté serveur, ces composants traitent souvent des données sensibles auxquelles l'utilisateur ne peut pas avoir accès. Je vous demanderai de les utiliser plus tard.
