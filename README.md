# GSB AppliFrais — Dossier technique

> Application web de gestion des notes de frais des visiteurs médicaux du laboratoire **Galaxy Swiss Bourdin (GSB)**.
> Projet réalisé dans le cadre de l'épreuve de **BTS SIO option SLAM** (Solutions Logicielles et Applications Métiers).

Ce document présente le fonctionnement de l'application du point de vue des deux profils d'utilisateurs : le **visiteur** et le **comptable**.

## Sommaire

1. [Présentation](#présentation)
2. [Comptes de démonstration](#comptes-de-démonstration)
3. [Authentification](#1-authentification)
4. [Vision Visiteur](#2-vision-visiteur)
5. [Vision Comptable](#3-vision-comptable)
6. [Cycle de vie d'une note de frais](#cycle-de-vie-dune-note-de-frais)
7. [Règles de gestion](#règles-de-gestion)

---

## Présentation

GSB AppliFrais permet de dématérialiser la saisie, le suivi et la validation des notes de frais.

| Profil | Fonctionnalités principales |
|---|---|
| **Visiteur** | Créer ses notes de frais mensuelles, ajouter des frais forfaitisés et hors forfait (avec justificatif), clôturer ses notes, suivre leur état |
| **Comptable** | Consulter toutes les notes, modifier leur statut, consulter les statistiques avec filtres |

## Comptes de démonstration

| Profil | Identifiant | Mot de passe |
|---|---|---|
| Visiteur | `bunisset@gsb.fr` | `gsb123` |
| Comptable | `axel.buiron@gmail.com` | `12345678` |

> ⚠️ Comptes de test uniquement, destinés à la démonstration.

---

## 1. Authentification

### 1.1 Connexion

<img width="605" height="601" alt="01-connexion" src="https://github.com/user-attachments/assets/6131b5c6-f523-42e1-8dae-0315292f46f5" />


| Élément | Description |
|---|---|
| Champ **Email** | Saisie de l'identifiant |
| Champ **Mot de passe** | Saisie du mot de passe |
| Bouton **Se connecter** | Authentifie l'utilisateur si l'identifiant et le mot de passe sont corrects |
| Lien **Créer un compte** | Redirige vers la page d'inscription |

### 1.2 Création de compte

<img width="747" height="992" alt="02-inscription" src="https://github.com/user-attachments/assets/36131f60-a65e-45d0-9d88-3e1e4381484a" />

| Élément | Description |
|---|---|
| Champs **Prénom** et **Nom** | Identité de l'utilisateur |
| Champ **Adresse e-mail** | Sert d'identifiant de connexion |
| Liste déroulante **Rôle** | Choix entre *Visiteur* et *Comptable* |
| Champs **Mot de passe** / **Confirmer le mot de passe** | Les deux valeurs doivent être identiques |
| Bouton **Créer mon compte** | Actif uniquement si tous les champs sont remplis et si les deux mots de passe correspondent |
| Lien **Se connecter** | Retour à la page de connexion |

---

## 2. Vision Visiteur

### 2.1 Page d'accueil — « Mes fiches »

<img width="1535" height="1021" alt="03-visiteur-accueil" src="https://github.com/user-attachments/assets/6d3d27b3-5dc7-4e28-9c40-06ca412320ee" />

| Élément | Description |
|---|---|
| Bandeau en haut | Affiche l'utilisateur connecté et son rôle |
| Bouton **Déconnexion** | Termine la session et renvoie vers la page de connexion |
| Bouton **Créer une note de frais** | Ouvre le formulaire de création |
| Bouton **Ouvrir** | Ouvre la note de frais concernée |
| Bouton **Supprimer** | Visible uniquement sur les fiches à l'état *Créée* |

### 2.2 Création d'une note de frais

<img width="1532" height="992" alt="04-visiteur-creation-note" src="https://github.com/user-attachments/assets/2a7dc45b-4e2b-4288-83fa-16a7eaa6ecec" />

| Élément | Description |
|---|---|
| Lien **Accueil** (logo) | Retour à la page d'accueil |
| Champ **Mois de la note** | Un visiteur ne peut pas créer deux notes pour le même mois |
| Champ **Kilométrage (KM)** | Nombre de kilomètres parcourus |
| Champ **Nuitées (NUI)** | Nombre de nuitées |
| Champ **Frais forfaitaires (EF)** | Frais forfaitaires |
| Champ **Repas (REP)** | Nombre de repas |
| Bouton **Ajouter un frais hors forfait** | Affiche le formulaire de saisie d'un frais hors forfait |
| Bouton **Créer la note de frais** | Enregistre la note |
| Lien **Annuler** | Abandonne la création et revient à l'accueil |

### 2.3 Ajout d'un frais hors forfait

<img width="1392" height="751" alt="05-visiteur-frais-hors-forfait" src="https://github.com/user-attachments/assets/1a2a1b89-ba2d-4c90-ad8e-b7df2e46c685" />

| Élément | Description |
|---|---|
| Champ **Date** | Date du frais |
| Champ **Libellé** | Description du frais |
| Champ **Montant** | Montant en euros |
| Bouton **Choisir un fichier** | Joint le justificatif (image, 5 Mo maximum, non conservé) |
| Bouton **Analyser le reçu** | Analyse le justificatif joint et pré-remplit automatiquement la date, le libellé et le montant |
| Bouton **Ajouter un frais hors forfait** | Ajoute un nouveau frais |
| Bouton **Retirer ce frais** | Supprime ce frais hors forfait |

### 2.4 Consultation et clôture d'une fiche

<img width="1511" height="792" alt="06-visiteur-fiche-haut" src="https://github.com/user-attachments/assets/73fe26f7-a8c8-4529-8bd3-6c3873240da9" />

L'**état** de la fiche et son **total** sont affichés sous le titre.

<img width="1848" height="997" alt="07-visiteur-fiche-cloture" src="https://github.com/user-attachments/assets/c0ae6bd8-ee30-4398-ab92-c747395fdd5c" />

| Élément | Description |
|---|---|
| Formulaire **Ajouter un frais hors forfait** | Disponible tant que la fiche est à l'état `CR` |
| Bouton **Clôturer** | Passe la fiche à l'état `CL` |

Une fois clôturée, la fiche n'est plus modifiable :

<img width="1566" height="971" alt="08-visiteur-fiche-cloturee" src="https://github.com/user-attachments/assets/d527cadf-753d-41ae-b9dc-0f152d341b98" />

---

## 3. Vision Comptable

### 3.1 Liste de toutes les fiches

<img width="1538" height="997" alt="09-comptable-liste" src="https://github.com/user-attachments/assets/81dcd0b5-6ce7-4f49-b781-285278f8cb7a" />

| Élément | Description |
|---|---|
| Lien **Statistiques** | Mène à la page des statistiques |
| Bouton **Ouvrir** | Ouvre la fiche concernée |
| Bouton **Déconnexion** | Termine la session |

### 3.2 Modification du statut d'une fiche

<img width="1892" height="1022" alt="10-comptable-statut" src="https://github.com/user-attachments/assets/e01930fa-f1f7-4139-9224-cd647096b150" />

| Élément | Description |
|---|---|
| Menu **Modifier le statut** | Liste de tous les statuts. Le statut *Créée* n'est plus proposé dès que le statut a été modifié une fois |
| Bouton **Enregistrer le statut** | Enregistre le statut choisi |

### 3.3 Statistiques

<img width="1885" height="1016" alt="11-comptable-statistiques" src="https://github.com/user-attachments/assets/801bbd89-1993-4470-8bd4-bc7fba83823b" />

Filtres disponibles :

| Filtre | Description |
|---|---|
| **Mois** | Trie par mois |
| **Visiteur** | Trie par visiteur |
| **Statut de la note** | Trie par statut |
| Bouton **Réinitialiser** | Remet tous les filtres à zéro |

La page présente le montant par type de frais, la répartition sous forme de graphique en anneau et un tableau récapitulatif.

<img width="1877" height="563" alt="12-comptable-statistiques-detail" src="https://github.com/user-attachments/assets/8864dcf6-1fc7-4fcc-8227-076ae26209ce" />

---

## Cycle de vie d'une note de frais

```mermaid
stateDiagram-v2
    [*] --> CR : Création par le visiteur
    CR --> CL : Clôture par le visiteur
    CL --> VA : Validation par le comptable
    VA --> MP : Mise en paiement
    MP --> RB : Remboursement
    RB --> [*]
```

| Code | Statut |
|---|---|
| `CR` | Créée |
| `CL` | Clôturée |
| `VA` | Validée |
| `MP` | Mise en paiement |
| `RB` | Remboursée |

## Règles de gestion

- Un visiteur ne peut créer **qu'une seule note de frais par mois**.
- Un visiteur ne peut **supprimer** que les fiches à l'état `CR`.
- Les frais hors forfait ne peuvent être ajoutés que tant que la fiche est à l'état `CR`.
- Les justificatifs sont limités à **5 Mo** (image) et **ne sont pas conservés** après analyse.
- Le comptable consulte **toutes** les fiches et fait évoluer leur statut.
- Le statut `CR` n'est plus sélectionnable après la première modification de statut.
<img width="605" height="601" alt="01-connexion" src="https://github.com/user-attachments/assets/3676ca2a-8683-4c54-8f41-380e7177c9e6" />
