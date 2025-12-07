from flask import Flask
from src.config import Config
from src.extensions import db, migrate, jwt

# Importar modelos para que Alembic (Migrate) los detecte
from src.models.auth import User
from src.models.inventory import Category, Product
from src.models.sales import Client, Invoice, InvoiceItem
from src.api import inventory, sales, auth

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Inicializar extensiones
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)

    @app.route('/')
    def hello():
        return {"status": "StockFlow API Running"}

    app.register_blueprint(inventory.bp)
    app.register_blueprint(sales.bp)
    app.register_blueprint(auth.bp)
    return app