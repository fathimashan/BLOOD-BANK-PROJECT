from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv
from config import DB_CONFIG

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)

def get_db_connection():
    try:
        conn = mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', ''),
            database=os.getenv('DB_NAME', 'bloodbank')
        )
        return conn
    except Error as e:
        app.logger.error('DB connection error: %s', e)
        print(f'Database connection failed: {str(e)}')
        return None


@app.route('/')
def home():
    return jsonify({'message': 'Blood Bank API is running'}), 200

@app.route('/donors', methods=['GET'])
def list_donors():
    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'db connection failed'}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT id, name, blood_type, city, phone FROM donors')
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(rows)


@app.route('/donors', methods=['POST'])
def register_donor():
    data = request.json
    required = ['name', 'blood_type']
    if not all(k in data for k in required):
        return jsonify({'error': 'missing fields'}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'db connection failed'}), 500
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO donors (name, blood_type, city, phone) VALUES (%s, %s, %s, %s)',
        (data.get('name'), data.get('blood_type'), data.get('city'), data.get('phone'))
    )
    conn.commit()
    donor_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'id': donor_id}), 201


@app.route('/requests', methods=['POST'])
def create_request():
    data = request.json
    required = ['blood_type', 'amount', 'hospital']
    if not all(k in data for k in required):
        return jsonify({'error': 'missing fields'}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'db connection failed'}), 500
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO requests (blood_type, amount, hospital, status) VALUES (%s, %s, %s, %s)',
        (data.get('blood_type'), data.get('amount'), data.get('hospital'), 'pending')
    )
    conn.commit()
    req_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'id': req_id}), 201


@app.route('/requests', methods=['GET'])
def list_requests():
    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'db connection failed'}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute('''
        SELECT id, blood_type, amount, hospital, status, 
               DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') as created_at 
        FROM requests 
        ORDER BY created_at DESC
    ''')
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(rows)

@app.route('/inventory', methods=['GET'])
def view_inventory():
    conn = get_db_connection()
    if not conn:
        return jsonify({'error': 'db connection failed'}), 500
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT blood_type, units FROM inventory')
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(rows)


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
