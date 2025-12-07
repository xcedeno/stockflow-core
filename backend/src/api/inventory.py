from flask import Blueprint, request, jsonify
from src.extensions import db
from src.models.inventory import Category, Product

bp = Blueprint('inventory', __name__, url_prefix='/api/inventory')

# --- CATEGORÍAS ---

@bp.route('/categories', methods=['GET'])
def get_categories():
    categories = Category.query.all()
    return jsonify([{
        'id': c.id, 
        'name': c.name
    } for c in categories]), 200

@bp.route('/categories', methods=['POST'])
def create_category():
    data = request.get_json()
    if not data.get('name'):
        return jsonify({'error': 'Name is required'}), 400
    
    # Validar duplicados
    if Category.query.filter_by(name=data['name']).first():
        return jsonify({'error': 'Category already exists'}), 400

    new_cat = Category(name=data['name'])
    db.session.add(new_cat)
    db.session.commit()
    
    return jsonify({'id': new_cat.id, 'name': new_cat.name}), 201

# --- PRODUCTOS ---

@bp.route('/products', methods=['GET'])
def get_products():
    products = Product.query.all()
    return jsonify([p.to_dict() for p in products]), 200

@bp.route('/products', methods=['POST'])
def create_product():
    data = request.get_json()
    required_fields = ['sku', 'name', 'price', 'category_id']
    
    # Validación simple
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'{field} is required'}), 400

    # Validar que la categoría exista
    if not db.session.get(Category, data['category_id']):
        return jsonify({'error': 'Category not found'}), 404

    # Validar SKU único
    if Product.query.filter_by(sku=data['sku']).first():
        return jsonify({'error': 'Product SKU already exists'}), 400

    new_product = Product(
        sku=data['sku'],
        name=data['name'],
        description=data.get('description', ''),
        price=float(data['price']),
        stock=data.get('stock', 0), # Stock inicial opcional
        category_id=data['category_id']
    )
    
    db.session.add(new_product)
    db.session.commit()
    
    return jsonify(new_product.to_dict()), 201