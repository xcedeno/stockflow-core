from src.extensions import db
from datetime import datetime

class Client(db.Model):
    __tablename__ = 'clients'
    
    id = db.Column(db.Integer, primary_key=True)
    document_id = db.Column(db.String(20), unique=True, nullable=False) # Cédula o RIF
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120))
    address = db.Column(db.Text)
    
    invoices = db.relationship('Invoice', backref='client', lazy=True)

class Invoice(db.Model):
    __tablename__ = 'invoices'
    
    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(20), unique=True, nullable=False) # Ej: FAC-0001
    date = db.Column(db.DateTime, default=datetime.utcnow)
    total_amount = db.Column(db.Float, default=0.0)
    
    # Claves foráneas
    client_id = db.Column(db.Integer, db.ForeignKey('clients.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False) # Vendedor
    
    # Relación con los detalles (items)
    # cascade="all, delete-orphan" significa que si borro la factura, se borran sus items
    items = db.relationship('InvoiceItem', backref='invoice', lazy=True, cascade="all, delete-orphan")

class InvoiceItem(db.Model):
    __tablename__ = 'invoice_items'
    
    id = db.Column(db.Integer, primary_key=True)
    quantity = db.Column(db.Integer, nullable=False)
    unit_price = db.Column(db.Float, nullable=False) # Precio al momento de la venta
    subtotal = db.Column(db.Float, nullable=False)
    
    invoice_id = db.Column(db.Integer, db.ForeignKey('invoices.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    
    # Relación para saber qué producto es (para poner el nombre en el PDF)
    product = db.relationship('Product')