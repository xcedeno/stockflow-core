from flask import Blueprint, request, jsonify
from src.extensions import db
from src.models.sales import Client, Invoice, InvoiceItem
from src.models.inventory import Product
from src.models.auth import User
from datetime import datetime

bp = Blueprint('sales', __name__, url_prefix='/api/sales')

@bp.route('/invoices', methods=['POST'])
def create_invoice():
    data = request.get_json()
    
    # 1. Validaciones Básicas
    if not data.get('items') or len(data['items']) == 0:
        return jsonify({'error': 'No items in invoice'}), 400
    
    # En un sistema real, obtendríamos el user_id del Token JWT
    # Por ahora usaremos un usuario default o lo recibimos (para pruebas)
    user_id = data.get('user_id', 1) 
    
    # Buscar o Crear Cliente Genérico (Consumidor Final) si no viene
    client_id = data.get('client_id')
    if not client_id:
        client = Client.query.filter_by(document_id='99999999').first()
        if not client:
            client = Client(document_id='99999999', name='Consumidor Final')
            db.session.add(client)
            db.session.commit()
        client_id = client.id

    # 2. Crear la Cabecera de la Factura
    # Generamos un código simple. En prod usaríamos una secuencia.
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    new_invoice = Invoice(
        code=f"FAC-{timestamp}",
        client_id=client_id,
        user_id=user_id,
        total_amount=0 # Lo calculamos abajo
    )
    
    db.session.add(new_invoice)
    
    try:
        total = 0
        # 3. Procesar cada item
        for item in data['items']:
            product_id = item.get('product_id')
            quantity = int(item.get('quantity', 1))
            
            # Bloqueamos el producto para evitar condiciones de carrera (opcional avanzado)
            product = db.session.get(Product, product_id)
            
            if not product:
                raise Exception(f"Producto ID {product_id} no encontrado")
            
            if product.stock < quantity:
                raise Exception(f"Stock insuficiente para {product.name}. Disponibles: {product.stock}")
            
            # A. Descontar Stock
            product.stock -= quantity
            
            # B. Calcular Subtotales (Precio histórico)
            subtotal = product.price * quantity
            total += subtotal
            
            # C. Crear Detalle
            invoice_item = InvoiceItem(
                invoice=new_invoice,
                product_id=product.id,
                quantity=quantity,
                unit_price=product.price,
                subtotal=subtotal
            )
            db.session.add(invoice_item)
        
        # 4. Actualizar total y cerrar transacción
        new_invoice.total_amount = total
        db.session.commit()
        
        return jsonify({
            'message': 'Venta exitosa',
            'invoice_id': new_invoice.id,
            'code': new_invoice.code,
            'total': total
        }), 201

    except Exception as e:
        db.session.rollback() # ¡IMPORTANTE! Deshacer todo si algo falla
        return jsonify({'error': str(e)}), 400