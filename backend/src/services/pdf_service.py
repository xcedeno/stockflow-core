from io import BytesIO
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib import colors

def generate_invoice_pdf(invoice):
    # Creamos un buffer en memoria (no guarda archivo en disco)
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=letter)
    width, height = letter

    # --- ENCABEZADO ---
    c.setFont("Helvetica-Bold", 20)
    c.drawString(50, height - 50, "StockFlow S.A.")
    
    c.setFont("Helvetica", 12)
    c.drawString(50, height - 70, "Rif: J-12345678-9")
    c.drawString(50, height - 85, "Dirección: Isla de Margarita, Nueva Esparta")
    
    # Datos de la Factura (Derecha)
    c.drawRightString(width - 50, height - 50, f"FACTURA: {invoice.code}")
    c.drawRightString(width - 50, height - 70, f"Fecha: {invoice.date.strftime('%d/%m/%Y')}")

    # Datos del Cliente
    c.line(50, height - 100, width - 50, height - 100)
    c.drawString(50, height - 120, f"Cliente: {invoice.client.name}")
    c.drawString(50, height - 135, f"Documento: {invoice.client.document_id}")

    # --- TABLA DE ITEMS ---
    y = height - 170
    # Encabezados de tabla
    c.setFont("Helvetica-Bold", 10)
    c.drawString(50, y, "CANT")
    c.drawString(100, y, "DESCRIPCIÓN")
    c.drawString(400, y, "PRECIO UNIT")
    c.drawString(500, y, "TOTAL")
    
    y -= 10
    c.line(50, y, width - 50, y)
    y -= 20

    # Filas
    c.setFont("Helvetica", 10)
    for item in invoice.items:
        c.drawString(50, y, str(item.quantity))
        c.drawString(100, y, item.product.name[:50]) # Cortar nombre si es muy largo
        c.drawString(400, y, f"${item.unit_price:.2f}")
        c.drawString(500, y, f"${item.subtotal:.2f}")
        y -= 20

    # --- TOTALES ---
    c.line(50, y, width - 50, y)
    y -= 30
    c.setFont("Helvetica-Bold", 14)
    c.drawRightString(width - 50, y, f"TOTAL A PAGAR: ${invoice.total_amount:.2f}")

    # Finalizar PDF
    c.showPage()
    c.save()
    
    # Mover el puntero al inicio del buffer para leerlo
    buffer.seek(0)
    return buffer