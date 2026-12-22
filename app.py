from flask import Flask, request, jsonify, make_response, render_template
from flaskext.mysql import MySQL

app = Flask(__name__)
mysql = MySQL()

app.config["MYSQL_DATABASE_HOST"] = "localhost"
app.config["MYSQL_DATABASE_PORT"] = 3306
app.config["MYSQL_DATABASE_USER"] = "root"
app.config["MYSQL_DATABASE_PASSWORD"] = "pass_root"
app.config["MYSQL_DATABASE_DB"] = "db_persons"
mysql.init_app(app)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/persons', methods=["GET"])  # slide 125
def selectPersons():
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("SELECT id, nom, prenom, points from person")

    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]
    cursor.close()

    # chaque ligne devient un dictionnaire
    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))

    return make_response(jsonify(json_data), 200)  # slide 57


@app.route('/api/persons', methods=["POST"])  # slide 126
def insertPerson():
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    conn = mysql.connect()
    cursor = conn.cursor()

    # nouvel id = max(id) + 1
    cursor.execute("SELECT max(id) from person")
    max_ID = cursor.fetchall()[0][0]
    if max_ID is None:
        max_ID = 0
    new_ID = str(max_ID + 1)

    req = "INSERT INTO person VALUES(" + new_ID + ', "' + nom + '", "' + prenom + '",' + points + ')'
    cursor.execute(req)
    conn.commit()
    cursor.close()

    # l'id créé est renvoyé au client
    json_data = [{'id': int(new_ID)}]
    return make_response(jsonify(json_data), 201)


@app.route('/api/persons/<string:id>', methods=["PUT"])  # slide 127
def updatePerson(id):
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("UPDATE person set "
                   ' nom="' + nom + '"'
                   ', prenom="' + prenom + '"'
                   ', points=' + points +
                   ' where id=' + id)
    conn.commit()
    cursor.close()

    return make_response("Record updated", 200)


@app.route('/api/persons/<string:id>', methods=["DELETE"])  # slide 128
def deletePerson(id):
    conn = mysql.connect()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM person where id=" + id)
    conn.commit()
    cursor.close()

    return make_response("Record deleted", 204)


if __name__ == '__main__':
    app.run(debug=True, port=5000)
