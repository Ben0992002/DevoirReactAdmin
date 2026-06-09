# Réponses aux questions — Partie 1

## Question 1.1
Le dataProvider est l'adaptateur entre React-Admin et l'API REST.
Il traduit les opérations internes (getList, getOne, create, update, delete)
en requêtes HTTP vers le backend.

## Question 1.2
Au chargement de la liste, une requête GET est envoyée :
GET http://localhost:3002/employees?_sort=id&_order=ASC&_start=0&_end=10

## Question 2.1
rowClick="edit" fait que cliquer sur une ligne navigue vers la page
de modification de cet enregistrement (/employees/:id/edit).

## Question 2.2
Avec perPage={2}, seuls 2 employés s'affichent par page. La pagination
apparaît en bas. React-Admin envoie _end=2 dans la requête HTTP.

## Question 3.1
Un message d'erreur rouge apparaît sous le champ ("Ce champ est obligatoire").
Le formulaire n'est pas soumis, aucune requête HTTP n'est envoyée.

## Question 3.2
La validation minValue(1500) bloque la soumission et affiche
"Le salaire minimum est 1500 €" sous le champ.

## Question 4.1
React-Admin envoie une requête PUT vers http://localhost:3002/employees/:id
avec le corps JSON complet de l'enregistrement modifié.

## Question 4.2
useRecordContext() est disponible uniquement dans un composant enfant
d'un contexte d'enregistrement (Edit, Show). Si l'enregistrement n'est
pas encore chargé, il retourne undefined. Il faut toujours tester
if (!record) return null.

## Question 5.1
- SimpleShowLayout : affiche les champs en une seule colonne verticale.
- TabbedShowLayout : organise les champs en plusieurs onglets,
  utile pour les enregistrements avec beaucoup de champs.
## Question 6.1
ReferenceField génère une requête HTTP de type GET regroupant les identifiants nécessaires. 
Avec json-server, cela donne un appel combiné comme : GET /employees?id=1&id=2... pour récupérer d'un coup tous les managers concernés.

## Question 6.2
Si managerId ne correspond à aucun employé, la cellule correspondante dans le tableau reste visuellement vide. 
L'application ne plante pas grâce à la gestion robuste des données manquantes par React-Admin.

## Question 7.1
Lors de la soumission de InternCreate, une méthode POST est émise vers l'endpoint http://localhost:3002/interns.

## Question 7.2
Nous utilisons le hook useWatch de react-hook-form. 
Il permet d'observer en temps réel si la case isRemunerate est cochée afin d'appliquer dynamiquement le validateur requis sur le champ remuneration.

## Question 8.1
ReferenceField est un composant visuel de haut niveau qui gère lui-même le chargement et l'affichage d'une relation dans un layout.

useGetOne est un hook bas niveau qui récupère la donnée brute en arrière-plan. 
On le préfère lorsqu'on doit manipuler la donnée ou créer un composant hautement personnalisé (comme une carte de profil).

## Question 8.2
Si useGetOne reçoit id: undefined sans l'option { enabled: false }, il va lancer une requête HTTP invalide vers l'API (ex: GET /employees/undefined), provoquant une erreur réseau. 
L'option enabled bloque l'appel tant que l'ID n'est pas disponible.

## Question 9.1
ReferenceManyField est un composant graphique prêt à l'emploi pour afficher les entités liées dans un sous-tableau.

useGetList est un hook bas niveau. 
Il est indispensable lorsqu'on doit effectuer des opérations complexes sur la liste récupérée, comme calculer des statistiques ou conditionner l'affichage global selon le nombre de résultats.

## Question 9.2
Pour optimiser la requête, on configure le paramètre de pagination à pagination: { page: 1, perPage: 1 }. 
Ainsi, l'API renvoie uniquement le premier enregistrement mais inclut le header X-Total-Count contenant le total exact, évitant de charger des centaines de lignes pour rien.

## Question 10.1
useUpdate utilise la méthode PUT par défaut. 
Pour forcer l'utilisation de PATCH, il faut configurer les options globales du dataProvider ou passer une option spécifique dans l'appel si le provider personnalisé le prend en charge.

## Question 10.2
previousData est nécessaire pour que React-Admin puisse appliquer l'optimistic UI (mise à jour visuelle instantanée avant confirmation du serveur). 
Si on l'omet, le framework ne sait pas à quoi ressemblait l'état précédent pour annuler proprement en cas d'échec de la requête.

## Question 11.1
Utiliser le composant <Create> force une navigation vers une page dédiée avec son propre cycle de vie.

Utiliser le hook useCreate permet d'exécuter l'action de création en arrière-plan de manière totalement transparente, par exemple depuis une fenêtre modale au-dessus de la liste courante sans perdre le contexte.

## Question 11.2
Après un succès avec useCreate, on déclenche manuellement un rafraîchissement des données en utilisant le hook useRefresh() fourni par React-Admin dans le callback onSuccess.

## Question 12.1
Les 4 appels useGetList se font en parallèle. 
React utilise un cycle de rendu où tous les hooks présents dans le composant s'exécutent simultanément dès le montage, ce qui permet à react-query d'envoyer les requêtes HTTP en même temps.

## Question 12.2
perPage: 1 est préférable car le Dashboard n'a besoin que du nombre total d'enregistrements (via les métadonnées de l'API) et non du détail des objets. 
Charger 100 lignes par requête saturerait inutilement la bande passante et la mémoire du navigateur.