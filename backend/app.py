from flask import Flask
from flask_cors import CORS
import os
# Asumimos que tienes el application factory pattern o una app simple para probar
app = Flask(__name__)
CORS(app)

@app.route('/')
def hello():
    db_url = os.environ.get('DATABASE_URL')
    return f"Conectado a Postgres en: {db_url}"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)