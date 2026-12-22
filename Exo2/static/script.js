let httpRequest;
let table;
let persons;

function getData() {
    httpRequest = new XMLHttpRequest();  // slide 72
    httpRequest.open('GET', '/getData');  // slide 73
    httpRequest.onreadystatechange = doAfficherData;  // slide 74
    httpRequest.send();  // slide 75
}

function doAfficherData() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {  // slide 77
        if (httpRequest.status === 200) {  // slide 78
            persons = JSON.parse(httpRequest.responseText);  // slides 62, 79

            // parcourir persons et insérer les lignes (slide 65)
            table = createTable();
            for (const person of persons) {
                insertRow(person, table);
            }
            document.body.append(table);
        } else {
            alert('Petit soucis');
        }
    }
}

function createTable() {
    // supprimer l'ancien tableau s'il existe
    if (typeof table !== 'undefined')
        table.remove();

    table = document.createElement("table");
    table.setAttribute("border", 1);

    const row = document.createElement("tr");

    const th_id     = document.createElement("th");
    const th_nom    = document.createElement("th");
    const th_prenom = document.createElement("th");
    const th_points = document.createElement("th");

    th_id.innerText     = "Id";
    th_nom.innerText    = "Nom";
    th_prenom.innerText = "Prénom";
    th_points.innerText = "Points";

    row.append(th_id);
    row.append(th_nom);
    row.append(th_prenom);
    row.append(th_points);
    table.append(row);

    return table;
}

function insertRow(person, table) {
    const row = document.createElement("tr");

    const td_id     = document.createElement("td");
    const td_nom    = document.createElement("td");
    const td_prenom = document.createElement("td");
    const td_points = document.createElement("td");

    td_id.innerText     = person["id"];
    td_nom.innerText    = person["nom"];
    td_prenom.innerText = person["prenom"];
    td_points.innerText = person["points"];

    row.append(td_id);
    row.append(td_nom);
    row.append(td_prenom);
    row.append(td_points);

    table.append(row);
}
