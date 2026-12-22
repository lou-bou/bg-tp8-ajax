let lignes = 0;
let total_points = 0;
let persons = [];
let httpRequest;

function doInsertRowTable(id, nom, prenom, points) {
    const table = document.getElementsByTagName("table")[0];

    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");
    const col6 = document.createElement("td");

    col1.innerText = id;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    const chkbox = document.createElement("input");
    chkbox.setAttribute("type", "checkbox");
    col5.append(chkbox);

    const btnEdit = document.createElement("button");
    btnEdit.innerText = "Edit";
    btnEdit.onclick = function () {
        editRow(btnEdit);
    };
    col6.append(btnEdit);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit");

    row.append(col1);
    row.append(col2);
    row.append(col3);
    row.append(col4);
    row.append(col5);
    row.append(col6);

    table.append(row);
}

function update_summary() {
    document.getElementById("p1").innerText = lignes + " ligne(s)";
    document.getElementById("p3").innerText = "Totale point(s)= " + total_points;
}

function doInsert(id, nom, prenom, points) {
    lignes++;
    total_points = total_points + points;
    doInsertRowTable(id, nom, prenom, points);
    update_summary();
}

function consoleTableau() {
    console.table(persons);
}

function deleteRow() {
    if (confirm('Voulez-vous vraiment supprimer les lignes ?')) {
        const table = document.getElementsByTagName("table")[0];
        const rows = table.getElementsByClassName("row");
        let i = 0;
        while (i < rows.length) {
            // la case à cocher est la 5e colonne, la dernière est edit
            if (rows[i].childNodes[4].firstChild.checked) {
                total_points = total_points - parseInt(rows[i].childNodes[3].innerText);

                const id = parseInt(rows[i].firstChild.innerText);
                deletePerson(id);

                rows[i].remove();
                persons.splice(i, 1);
                i--;
                lignes--;
            }
            i++;
        }
        alert("Ligne(s) supprimée(s) avec succès !");
        update_summary();
    }
}

function actualiser() {
    getPersons();
}

function getPersons() {
    httpRequest = new XMLHttpRequest();  // slide 72
    httpRequest.open('GET', '/api/persons');  // slide 73
    httpRequest.onreadystatechange = doAfficherPersons;  // slide 74
    httpRequest.send();  // slide 75
}

function doAfficherPersons() {
    // vider le tableau avant de le remplir
    const table = document.getElementsByTagName("table")[0];
    const rows = table.getElementsByClassName("row");
    for (const row of [...rows]) {
        row.remove();
    }
    lignes = 0;
    total_points = 0;

    if (httpRequest.readyState === XMLHttpRequest.DONE) {  // slide 77
        if (httpRequest.status === 200) {  // slide 78
            persons = JSON.parse(httpRequest.responseText);  // slides 62, 79
            for (const person of persons) {  // slide 65
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
        } else {
            alert('Petit soucis');
        }
    }
}

function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("POST", "api/persons");
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        httpRequest.onreadystatechange = function () {
            if (httpRequest.readyState === 4 && httpRequest.status === 201) {
                // le serveur renvoie l'id de la ligne créée
                const resp = JSON.parse(httpRequest.response);
                const id = resp[0]["id"];
                doInsert(id, nom, prenom, points);
                persons.push({id, nom, prenom, points});
            }
        };

        const data = "valNom=" + encodeURIComponent(nom)
                   + "&valPrenom=" + encodeURIComponent(prenom)
                   + "&valPoints=" + points;
        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

function deletePerson(id) {
    httpRequest = new XMLHttpRequest();
    httpRequest.open('DELETE', '/api/persons/' + id);
    httpRequest.send();
}

function editRow(btnEdit) {
    document.getElementById("form_edit_container").hidden = false;
    document.getElementById("form_container").hidden = true;

    const tr = btnEdit.parentNode.parentNode;

    document.getElementById("form_edit_id").value     = tr.childNodes[0].innerText;
    document.getElementById("form_edit_nom").value    = tr.childNodes[1].innerText;
    document.getElementById("form_edit_prenom").value = tr.childNodes[2].innerText;
    document.getElementById("form_edit_points").value = tr.childNodes[3].innerText;
}

function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

function doEditData() {
    const elt_id     = document.getElementById("form_edit_id");
    const elt_nom    = document.getElementById("form_edit_nom");
    const elt_prenom = document.getElementById("form_edit_prenom");
    const elt_points = document.getElementById("form_edit_points");

    const id     = elt_id.value;
    const nom    = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        httpRequest = new XMLHttpRequest();
        httpRequest.open("PUT", "api/persons/" + id);
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // recharger le tableau une fois la modification faite
        httpRequest.onreadystatechange = function () {
            if (this.readyState === XMLHttpRequest.DONE) {
                actualiser();
            }
        };

        const data = "valNom=" + encodeURIComponent(nom)
                   + "&valPrenom=" + encodeURIComponent(prenom)
                   + "&valPoints=" + points;
        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
        annulerEdit();
    }
}

// charger les données à l'ouverture de la page
init();

function init() {
    getPersons();
}
