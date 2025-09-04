<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Liste des Chambres</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body {
            background-color: #eef5fc;
            color: #2c3e50;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        h1 {
            text-align: center;
            margin-top: 20px;
            color: #2e86c1;
        }
        p {
            text-align: center;
            font-size: 18px;
        }
        a {
            color: #3498db;
            text-decoration: none;
            font-weight: bold;
        }
        a:hover {
            text-decoration: underline;
        }
        table {
            margin: 20px auto;
            width: 90%;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }
        thead {
            background-color: #2e86c1;
            color: #fff;
        }
        tbody tr:hover {
            background-color: #d6eaf8;
        }
        th, td {
            text-align: center;
            padding: 10px;
        }
    </style>
</head>
<body>
    <h1>Liste des Chambres</h1>
    <p><strong>Hôtel choisi :</strong> ${hotel.titre}</p>
    <p><strong>Lieu :</strong> ${hotel.lieu}</p>
    <div class="text-center mb-3">
        <a href="AvantAjouterChambre?hotelId=${hotel.id}" class="btn btn-primary">Ajouter une chambre</a>
    </div>
    <table class="table table-hover table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Titre</th>
                <th>Nombre de lits</th>
            </tr>
        </thead>
        <tbody>
            <c:forEach var="chambre" items="${chambres}">
                <tr>
                    <td>${chambre.id}</td>
                    <td>${chambre.titre}</td>
                    <td>${chambre.nbLits}</td>
                </tr>
            </c:forEach>
        </tbody>
    </table>
</body>
</html>
