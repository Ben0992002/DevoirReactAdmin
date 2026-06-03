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