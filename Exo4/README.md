# Exercice 4 : Tester le Service Web avec ARC

Serveur : `Exo3/app.py` lancé sur le port 5000, MySQL lancé (db_persons, table person).
Dans ARC (ou Postman), Content-Type = `application/x-www-form-urlencoded` pour POST et PUT.

| Endpoint | Méthode | URL | Corps (formulaire) | Statut attendu | Résultat obtenu |
|---|---|---|---|---|---|
| Consultation | GET | http://localhost:5000/api/persons | (vide) | 200 OK + JSON | 200, liste des personnes en JSON |
| Insertion | POST | http://localhost:5000/api/persons | valNom=SUN, valPrenom=SHINE, valPoints=17 | 201 CREATED + id | 201, `[{"id": 4}]` |
| Mise à jour | PUT | http://localhost:5000/api/persons/4 | valNom=SUN2, valPrenom=SHINE2, valPoints=20 | 200 OK | 200, "Record updated" |
| Suppression | DELETE | http://localhost:5000/api/persons/4 | (vide) | 204 NO CONTENT | 204 |

Après chaque requête, vérification dans le client MySQL : `SELECT * FROM person;`
(la ligne 4 apparaît après le POST, est modifiée après le PUT, disparaît après le DELETE).

Mêmes tests en ligne de commande (équivalent ARC) :

```bash
curl -i http://localhost:5000/api/persons
curl -i -X POST   -d "valNom=SUN&valPrenom=SHINE&valPoints=17"   http://localhost:5000/api/persons
curl -i -X PUT    -d "valNom=SUN2&valPrenom=SHINE2&valPoints=20" http://localhost:5000/api/persons/4
curl -i -X DELETE http://localhost:5000/api/persons/4
```
