from flask import Blueprint, request, jsonify, send_file
from src.extensions import db
from src.models.sales import Client, Invoice, InvoiceItem
from src.models.inventory import Product
from src.models.auth import User
from src.services.pdf_service import generate_invoice_pdf
from datetime import datetime

bp = Blueprint('sales', __name__, url_prefix='/api/sales')

@bp.route('/invoices', methods=['POST'])
def create_invoice():
    data = request.get_json()
    
    # 1. Validaciones Básicas
    if not data.get('items') or len(data['items']) == 0:
        return jsonify({'error': 'No items in invoice'}), 400
    
    # En un sistema real, obtendríamos el user_id del Token JWT
    user_id = data.get('user_id', 1) 
    
    # Buscar o Crear Cliente Genérico
    client_id = data.get('client_id')
    if not client_id:
        client = Client.query.filter_by(document_id='99999999').first()
        if not client:
            client = Client(document_id='99999999', name='Consumidor Final')
            db.session.add(client)
            db.session.commit()
        client_id = client.id

    # 2. Crear la Cabecera de la Factura
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    new_invoice = Invoice(
        code=f"FAC-{timestamp}",
        client_id=client_id,
        user_id=user_id,
        total_amount=0 
    )
    
    db.session.add(new_invoice)
    
    try:
        total = 0
        # 3. Procesar cada item
        for item in data['items']:
            product_id = item.get('product_id')
            quantity = int(item.get('quantity', 1))
            
            product = db.session.get(Product, product_id)
            
            if not product:
                raise Exception(f"Producto ID {product_id} no encontrado")
            
            if product.stock < quantity:
                raise Exception(f"Stock insuficiente para {product.name}. Disponibles: {product.stock}")
            
            # A. Descontar Stock
            product.stock -= quantity
            
            # B. Calcular Subtotales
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
        
        # --- AQUÍ TERMINA EL PROCESO DE VENTA EXITOSO ---
        return jsonify({
            'message': 'Venta exitosa',
            'invoice_id': new_invoice.id,
            'code': new_invoice.code,
            'total': total
        }), 201

    except Exception as e:
        db.session.rollback() # Si falla algo, deshacemos cambios
        return jsonify({'error': str(e)}), 400


# --- NUEVA FUNCIÓN (FUERA DE LA ANTERIOR) ---
@bp.route('/invoices/<int:invoice_id>/pdf', methods=['GET'])
def download_invoice(invoice_id):
    # Buscar factura
    invoice = db.session.get(Invoice, invoice_id)
    if not invoice:
        return jsonify({'error': 'Factura no encontrada'}), 404

    # Generar PDF en memoria
    pdf_buffer = generate_invoice_pdf(invoice)

    # Enviar al navegador como archivo descargable
    return send_file(
        pdf_buffer,
        as_attachment=True,
        download_name=f"{invoice.code}.pdf",
        mimetype='application/pdf'
    )