
import json
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

# Fichier contenant les combattants
FICHIER_COMBATTANTS = Path(__file__).with_name("bibliotheque_combattant.json")


class ServeurCombattants(SimpleHTTPRequestHandler):

    # Récupération des données
    def do_GET(self):

        if urlparse(self.path).path == "/api/combattants":

            if not FICHIER_COMBATTANTS.exists():
                FICHIER_COMBATTANTS.write_text(
                    '{"combattants": []}',
                    encoding="utf-8"
                )

            donnees = json.loads(
                FICHIER_COMBATTANTS.read_text(encoding="utf-8")
            )

            if not isinstance(donnees, dict) or not isinstance(donnees.get("combattants"), list):
                donnees = {"combattants": []}

            contenu = json.dumps(donnees, ensure_ascii=False).encode("utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(contenu)))
            self.end_headers()
            self.wfile.write(contenu)

        else:
            super().do_GET()

    # Enregistrement des données
    def do_POST(self):

        if urlparse(self.path).path != "/api/combattants":
            self.send_error(404)
            return

        try:
            longueur = int(self.headers.get("Content-Length", 0))
            donnees = json.loads(self.rfile.read(longueur))

            if not isinstance(donnees, dict) or not isinstance(donnees.get("combattants"), list):
                raise ValueError("Format de bibliothèque invalide.")

            contenu = json.dumps(
                donnees,
                ensure_ascii=False,
                indent=4
            )

            FICHIER_COMBATTANTS.write_text(contenu, encoding="utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(b'{"success": true}')

        except (ValueError, json.JSONDecodeError):
            self.send_error(400, "Donnees JSON invalides")

        except Exception as erreur:
            self.send_error(500, str(erreur))


# Lancement du serveur
serveur = ThreadingHTTPServer(
    ("127.0.0.1", 8000),
    ServeurCombattants
)

print("Serveur demarre : http://127.0.0.1:8000")
print("Appuyez sur CTRL+C pour arreter le serveur.")

serveur.serve_forever()
