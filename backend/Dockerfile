# Usamos Python 3.11 versión 'slim' para que pese menos
FROM python:3.11-slim

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# (Opcional pero recomendado) Instalamos dependencias del sistema para PostgreSQL
# A veces psycopg2 necesita gcc y libpq-dev para compilar
RUN apt-get update \
    && apt-get install -y --no-install-recommends gcc libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copiamos primero los requerimientos para aprovechar la caché de Docker
COPY requirements.txt .

# Instalamos las dependencias de Python
RUN pip install --no-cache-dir -r requirements.txt

# Copiamos el resto del código
COPY . .

# Exponemos el puerto de Flask
EXPOSE 5000

# Comando para iniciar la app
CMD ["python", "app.py"]