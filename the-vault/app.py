#!/usr/bin/env python3
"""
CTF Challenge: "The Vault"
An extremely hard web challenge featuring multiple exploitation vectors
"""

import os
import time
import hmac
import hashlib
import sqlite3
import secrets
import threading
from datetime import datetime, timedelta
from flask import Flask, request, render_template_string, session, jsonify, redirect, url_for
from werkzeug.security import generate_password_hash, check_password_hash
import base64
import re
from cryptography.fernet import Fernet
from functools import wraps

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'super_secret_key_for_ctf_challenge_2025')

# Flag components - distributed across multiple stages
FLAG_PARTS = {
    'part1': 'CTF{m4st3r_',
    'part2': 'of_w3b_',
    'part3': 'h4ck1ng_',
    'part4': 'ch4ll3ng3s}',
    'admin_secret': 'vault_admin_2025'
}

# Custom crypto implementation with deliberate timing vulnerability
class VulnerableCrypto:
    def __init__(self):
        self.key = b'this_is_a_very_secret_key_for_encryption'
        
    def custom_hash(self, data):
        """Custom hash with timing attack vulnerability"""
        secret = "timing_attack_secret_2025"
        result = ""
        for i, char in enumerate(data):
            # Deliberate timing vulnerability
            for j, secret_char in enumerate(secret):
                if i < len(secret) and char == secret_char:
                    time.sleep(0.01)  # Timing leak
                    result += char
                    break
            else:
                result += hashlib.md5(char.encode()).hexdigest()[:2]
        return result
    
    def encrypt_token(self, user_id, role='user'):
        """Create encrypted token with predictable structure"""
        timestamp = int(time.time())
        data = f"{user_id}:{role}:{timestamp}"
        encrypted = base64.b64encode(data.encode()).decode()
        signature = hmac.new(self.key, encrypted.encode(), hashlib.sha256).hexdigest()
        return f"{encrypted}.{signature}"
    
    def decrypt_token(self, token):
        """Decrypt and verify token"""
        try:
            encrypted, signature = token.split('.')
            expected_sig = hmac.new(self.key, encrypted.encode(), hashlib.sha256).hexdigest()
            
            # Timing attack vulnerability in signature comparison
            if self._insecure_compare(signature, expected_sig):
                data = base64.b64decode(encrypted).decode()
                user_id, role, timestamp = data.split(':')
                if int(time.time()) - int(timestamp) < 3600:  # 1 hour validity
                    return {'user_id': user_id, 'role': role, 'timestamp': timestamp}
        except:
            pass
        return None
    
    def _insecure_compare(self, a, b):
        """Insecure string comparison with timing leak"""
        if len(a) != len(b):
            return False
        for i in range(len(a)):
            if a[i] != b[i]:
                return False
            time.sleep(0.001)  # Timing leak
        return True

crypto = VulnerableCrypto()

# Database setup with complex schema
def init_db():
    conn = sqlite3.connect('vault.db')
    c = conn.cursor()
    
    # Users table
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        username TEXT UNIQUE,
        password_hash TEXT,
        role TEXT DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        secret_data TEXT
    )''')
    
    # Vault entries table
    c.execute('''CREATE TABLE IF NOT EXISTS vault_entries (
        id INTEGER PRIMARY KEY,
        user_id INTEGER,
        title TEXT,
        content TEXT,
        encrypted_content BLOB,
        access_level INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
    )''')
    
    # Admin logs table (hidden functionality)
    c.execute('''CREATE TABLE IF NOT EXISTS admin_logs (
        id INTEGER PRIMARY KEY,
        action TEXT,
        user_agent TEXT,
        ip_address TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        hidden_flag TEXT
    )''')
    
    # Create admin user with special encoding
    admin_password = generate_password_hash('admin_vault_2025!')
    c.execute("INSERT OR IGNORE INTO users (username, password_hash, role, secret_data) VALUES (?, ?, ?, ?)",
              ('admin', admin_password, 'admin', FLAG_PARTS['part2']))
    
    # Create regular test user
    user_password = generate_password_hash('password123')
    c.execute("INSERT OR IGNORE INTO users (username, password_hash, role, secret_data) VALUES (?, ?, ?, ?)",
              ('testuser', user_password, 'user', 'regular_user_data'))
    
    # Insert some vault entries with hidden flags
    c.execute("INSERT OR IGNORE INTO vault_entries (user_id, title, content, access_level) VALUES (?, ?, ?, ?)",
              (1, 'Secret Document', FLAG_PARTS['part1'], 5))
    c.execute("INSERT OR IGNORE INTO vault_entries (user_id, title, content, access_level) VALUES (?, ?, ?, ?)",
              (1, 'Top Secret', FLAG_PARTS['part3'], 10))
    
    # Insert admin log with flag
    c.execute("INSERT OR IGNORE INTO admin_logs (action, user_agent, ip_address, hidden_flag) VALUES (?, ?, ?, ?)",
              ('system_init', 'CTF_Challenge_Bot', '127.0.0.1', FLAG_PARTS['part4']))
    
    conn.commit()
    conn.close()

# Race condition protection (deliberately flawed)
user_creation_locks = {}
lock_creation_lock = threading.Lock()

def get_user_lock(username):
    with lock_creation_lock:
        if username not in user_creation_locks:
            user_creation_locks[username] = threading.Lock()
        return user_creation_locks[username]

# Custom authentication decorator
def auth_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = session.get('auth_token')
        if not token:
            return redirect(url_for('login'))
        
        user_data = crypto.decrypt_token(token)
        if not user_data:
            session.clear()
            return redirect(url_for('login'))
        
        request.user_data = user_data
        return f(*args, **kwargs)
    return decorated_function

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = session.get('auth_token')
        if not token:
            return jsonify({'error': 'Unauthorized'}), 401
        
        user_data = crypto.decrypt_token(token)
        if not user_data or user_data['role'] != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        
        request.user_data = user_data
        return f(*args, **kwargs)
    return decorated_function

@app.route('/')
def index():
    return render_template_string('''
    <!DOCTYPE html>
    <html>
    <head>
        <title>The Vault - Secure Storage System</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
            .container { max-width: 800px; margin: 0 auto; }
            .header { text-align: center; margin-bottom: 30px; }
            .nav { margin: 20px 0; }
            .nav a { color: #4CAF50; text-decoration: none; margin: 0 15px; }
            .content { background: #2a2a2a; padding: 20px; border-radius: 5px; }
            .warning { color: #ff6b6b; font-size: 12px; margin-top: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🔐 The Vault</h1>
                <p>Ultra-Secure Digital Storage System v2.5</p>
            </div>
            <div class="nav">
                <a href="/login">Login</a>
                <a href="/register">Register</a>
                <a href="/vault">My Vault</a>
                <a href="/crypto">Crypto Tools</a>
                <!-- <a href="/admin" style="display:none;">Admin Panel</a> -->
            </div>
            <div class="content">
                <h2>Welcome to The Vault</h2>
                <p>Your data is protected by our state-of-the-art encryption algorithms and multi-layer security system.</p>
                <p>Features:</p>
                <ul>
                    <li>Military-grade encryption</li>
                    <li>Secure authentication tokens</li>
                    <li>Role-based access control</li>
                    <li>Advanced timing-resistant operations</li>
                </ul>
                <div class="warning">
                    ⚠️ This system is for authorized personnel only. Unauthorized access attempts are logged and monitored.
                    <!-- DEBUG: Flag part location hints - crypto timing, sql injection, template injection, race condition -->
                </div>
            </div>
        </div>
    </body>
    </html>
    ''')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form.get('username', '')
        password = request.form.get('password', '')
        
        conn = sqlite3.connect('vault.db')
        c = conn.cursor()
        
        # Vulnerable SQL query (but requires complex injection)
        # The challenge: bypass the custom encoding and filters
        encoded_username = base64.b64encode(username.encode()).decode()
        
        try:
            # Multiple layers of "protection" that can be bypassed
            if any(char in username.lower() for char in ['select', 'union', 'drop', '--', ';']):
                return jsonify({'error': 'Invalid characters detected'}), 400
            
            # Custom encoding bypass opportunity
            query = f"SELECT id, username, password_hash, role, secret_data FROM users WHERE username = '{encoded_username}'"
            query = query.replace("'", "''")  # SQL injection protection attempt
            
            # But we decode it back (vulnerability!)
            decoded_query = query.replace(encoded_username, username)
            
            c.execute(decoded_query)
            user = c.fetchone()
            
            if user and check_password_hash(user[2], password):
                token = crypto.encrypt_token(user[0], user[3])
                session['auth_token'] = token
                session['username'] = user[1]
                return redirect(url_for('vault'))
            else:
                return render_template_string(login_template, error="Invalid credentials")
                
        except sqlite3.Error as e:
            # SQL error might leak information
            return render_template_string(login_template, error=f"Database error: {str(e)}")
        finally:
            conn.close()
    
    return render_template_string(login_template)

login_template = '''
<!DOCTYPE html>
<html>
<head>
    <title>Login - The Vault</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
        .container { max-width: 400px; margin: 0 auto; }
        .form-group { margin: 15px 0; }
        input { width: 100%; padding: 10px; margin: 5px 0; background: #3a3a3a; border: 1px solid #555; color: #fff; }
        button { background: #4CAF50; color: white; padding: 12px 20px; border: none; cursor: pointer; }
        .error { color: #ff6b6b; margin: 10px 0; }
        .back { margin-top: 20px; }
        .back a { color: #4CAF50; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Login to The Vault</h2>
        {% if error %}
            <div class="error">{{ error }}</div>
        {% endif %}
        <form method="POST">
            <div class="form-group">
                <input type="text" name="username" placeholder="Username" required>
            </div>
            <div class="form-group">
                <input type="password" name="password" placeholder="Password" required>
            </div>
            <button type="submit">Login</button>
        </form>
        <div class="back">
            <a href="/">← Back to Home</a>
        </div>
    </div>
</body>
</html>
'''

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form.get('username', '')
        password = request.form.get('password', '')
        
        if len(username) < 3 or len(password) < 6:
            return render_template_string(register_template, error="Username must be 3+ chars, password 6+ chars")
        
        # Race condition vulnerability in user creation
        user_lock = get_user_lock(username)
        
        with user_lock:
            # Small delay to create race condition window
            time.sleep(0.1)
            
            conn = sqlite3.connect('vault.db')
            c = conn.cursor()
            
            try:
                # Check if user exists
                c.execute("SELECT id FROM users WHERE username = ?", (username,))
                if c.fetchone():
                    return render_template_string(register_template, error="Username already exists")
                
                # Create user
                password_hash = generate_password_hash(password)
                c.execute("INSERT INTO users (username, password_hash, secret_data) VALUES (?, ?, ?)",
                         (username, password_hash, "user_data"))
                conn.commit()
                
                return redirect(url_for('login'))
                
            except sqlite3.Error as e:
                return render_template_string(register_template, error=f"Database error: {str(e)}")
            finally:
                conn.close()
    
    return render_template_string(register_template)

register_template = '''
<!DOCTYPE html>
<html>
<head>
    <title>Register - The Vault</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
        .container { max-width: 400px; margin: 0 auto; }
        .form-group { margin: 15px 0; }
        input { width: 100%; padding: 10px; margin: 5px 0; background: #3a3a3a; border: 1px solid #555; color: #fff; }
        button { background: #4CAF50; color: white; padding: 12px 20px; border: none; cursor: pointer; }
        .error { color: #ff6b6b; margin: 10px 0; }
        .back { margin-top: 20px; }
        .back a { color: #4CAF50; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <h2>Register for The Vault</h2>
        {% if error %}
            <div class="error">{{ error }}</div>
        {% endif %}
        <form method="POST">
            <div class="form-group">
                <input type="text" name="username" placeholder="Username" required>
            </div>
            <div class="form-group">
                <input type="password" name="password" placeholder="Password" required>
            </div>
            <button type="submit">Register</button>
        </form>
        <div class="back">
            <a href="/">← Back to Home</a>
        </div>
    </div>
</body>
</html>
'''

@app.route('/vault')
@auth_required
def vault():
    conn = sqlite3.connect('vault.db')
    c = conn.cursor()
    
    user_id = request.user_data['user_id']
    role = request.user_data['role']
    
    # Get user's vault entries based on access level
    if role == 'admin':
        c.execute("SELECT id, title, content, access_level FROM vault_entries ORDER BY access_level DESC")
    else:
        c.execute("SELECT id, title, content, access_level FROM vault_entries WHERE user_id = ? AND access_level <= 3", (user_id,))
    
    entries = c.fetchall()
    conn.close()
    
    return render_template_string(vault_template, entries=entries, role=role, username=session.get('username'))

vault_template = '''
<!DOCTYPE html>
<html>
<head>
    <title>My Vault</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
        .container { max-width: 800px; margin: 0 auto; }
        .header { display: flex; justify-content: space-between; align-items: center; }
        .entry { background: #2a2a2a; padding: 15px; margin: 10px 0; border-radius: 5px; }
        .access-level { color: #ffa500; font-size: 12px; }
        .content { margin: 10px 0; font-family: monospace; }
        .nav a { color: #4CAF50; text-decoration: none; margin: 0 15px; }
        .logout { color: #ff6b6b; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>🔐 My Vault</h2>
            <div>
                Welcome, {{ username }} ({{ role }})
                <a href="/" class="nav">Home</a>
                <a href="/logout" class="logout">Logout</a>
            </div>
        </div>
        
        {% for entry in entries %}
        <div class="entry">
            <h3>{{ entry[1] }}</h3>
            <div class="access-level">Access Level: {{ entry[3] }}</div>
            <div class="content">{{ entry[2] }}</div>
        </div>
        {% endfor %}
        
        {% if role == 'admin' %}
        <div style="margin-top: 30px; padding: 15px; background: #3a1a1a; border-radius: 5px;">
            <h3>Admin Functions</h3>
            <a href="/admin/logs" style="color: #ffa500;">View System Logs</a>
        </div>
        {% endif %}
    </div>
</body>
</html>
'''

@app.route('/crypto', methods=['GET', 'POST'])
def crypto_tools():
    result = ""
    if request.method == 'POST':
        action = request.form.get('action')
        data = request.form.get('data', '')
        
        if action == 'hash':
            # Timing attack vulnerability
            result = crypto.custom_hash(data)
        elif action == 'token':
            # Token generation for testing
            user_id = request.form.get('user_id', '1')
            role = request.form.get('role', 'user')
            result = crypto.encrypt_token(user_id, role)
        elif action == 'decode':
            # Token decoding
            token_data = crypto.decrypt_token(data)
            result = str(token_data) if token_data else "Invalid token"
    
    return render_template_string(crypto_template, result=result)

crypto_template = '''
<!DOCTYPE html>
<html>
<head>
    <title>Crypto Tools - The Vault</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
        .container { max-width: 600px; margin: 0 auto; }
        .tool { background: #2a2a2a; padding: 20px; margin: 15px 0; border-radius: 5px; }
        input, select, textarea { width: 100%; padding: 8px; margin: 5px 0; background: #3a3a3a; border: 1px solid #555; color: #fff; }
        button { background: #4CAF50; color: white; padding: 10px 15px; border: none; cursor: pointer; margin: 5px; }
        .result { background: #1a3a1a; padding: 10px; margin: 10px 0; border-radius: 3px; font-family: monospace; word-break: break-all; }
        .back a { color: #4CAF50; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <h2>🔐 Crypto Tools</h2>
        
        <div class="tool">
            <h3>Custom Hash Function</h3>
            <form method="POST">
                <input type="hidden" name="action" value="hash">
                <textarea name="data" placeholder="Enter data to hash..." rows="3"></textarea>
                <button type="submit">Generate Hash</button>
            </form>
        </div>
        
        <div class="tool">
            <h3>Token Generator</h3>
            <form method="POST">
                <input type="hidden" name="action" value="token">
                <input type="text" name="user_id" placeholder="User ID" value="1">
                <select name="role">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
                <button type="submit">Generate Token</button>
            </form>
        </div>
        
        <div class="tool">
            <h3>Token Decoder</h3>
            <form method="POST">
                <input type="hidden" name="action" value="decode">
                <textarea name="data" placeholder="Enter token to decode..." rows="2"></textarea>
                <button type="submit">Decode Token</button>
            </form>
        </div>
        
        {% if result %}
        <div class="result">
            <strong>Result:</strong><br>
            {{ result }}
        </div>
        {% endif %}
        
        <div class="back">
            <a href="/">← Back to Home</a>
        </div>
    </div>
</body>
</html>
'''

# Hidden admin endpoints
@app.route('/admin')
@admin_required
def admin_panel():
    return render_template_string('''
    <!DOCTYPE html>
    <html>
    <head>
        <title>Admin Panel - The Vault</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
            .container { max-width: 800px; margin: 0 auto; }
            .panel { background: #2a2a2a; padding: 20px; margin: 15px 0; border-radius: 5px; }
            .nav a { color: #ffa500; text-decoration: none; margin: 0 15px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>🛡️ Admin Panel</h2>
            <div class="panel">
                <h3>System Administration</h3>
                <div class="nav">
                    <a href="/admin/logs">System Logs</a>
                    <a href="/admin/users">User Management</a>
                    <a href="/admin/debug">Debug Console</a>
                </div>
            </div>
        </div>
    </body>
    </html>
    ''')

@app.route('/admin/logs')
@admin_required
def admin_logs():
    conn = sqlite3.connect('vault.db')
    c = conn.cursor()
    c.execute("SELECT action, user_agent, ip_address, timestamp, hidden_flag FROM admin_logs ORDER BY timestamp DESC")
    logs = c.fetchall()
    conn.close()
    
    return render_template_string('''
    <!DOCTYPE html>
    <html>
    <head>
        <title>System Logs</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
            .container { max-width: 1000px; margin: 0 auto; }
            .log { background: #2a2a2a; padding: 10px; margin: 5px 0; border-radius: 3px; font-family: monospace; }
            .flag { color: #ffa500; font-weight: bold; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>📋 System Logs</h2>
            {% for log in logs %}
            <div class="log">
                <strong>{{ log[3] }}</strong> - {{ log[0] }} - {{ log[1] }} - {{ log[2] }}
                {% if log[4] %}
                <span class="flag">FLAG: {{ log[4] }}</span>
                {% endif %}
            </div>
            {% endfor %}
        </div>
    </body>
    </html>
    ''', logs=logs)

@app.route('/admin/debug', methods=['GET', 'POST'])
@admin_required
def admin_debug():
    if request.method == 'POST':
        # SSTI vulnerability in debug console
        template_code = request.form.get('template', '')
        try:
            # Dangerous: rendering user input as template
            result = render_template_string(template_code)
            return jsonify({'result': result})
        except Exception as e:
            return jsonify({'error': str(e)})
    
    return render_template_string('''
    <!DOCTYPE html>
    <html>
    <head>
        <title>Debug Console</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #1a1a1a; color: #fff; }
            .container { max-width: 800px; margin: 0 auto; }
            textarea { width: 100%; height: 200px; background: #3a3a3a; border: 1px solid #555; color: #fff; font-family: monospace; }
            button { background: #4CAF50; color: white; padding: 10px 15px; border: none; cursor: pointer; }
            .result { background: #1a3a1a; padding: 15px; margin: 15px 0; border-radius: 5px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>🐛 Debug Console</h2>
            <p>Template testing environment for developers</p>
            <form id="debugForm">
                <textarea name="template" placeholder="Enter Jinja2 template code...">{{ "Hello World" }}</textarea>
                <br><button type="submit">Execute Template</button>
            </form>
            <div id="result" class="result" style="display:none;"></div>
        </div>
        
        <script>
        document.getElementById('debugForm').onsubmit = function(e) {
            e.preventDefault();
            fetch('/admin/debug', {
                method: 'POST',
                body: new FormData(this)
            })
            .then(r => r.json())
            .then(data => {
                document.getElementById('result').style.display = 'block';
                document.getElementById('result').innerHTML = '<strong>Result:</strong><br>' + 
                    (data.result || 'Error: ' + data.error);
            });
        };
        </script>
    </body>
    </html>
    ''')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

# Hidden API endpoint for advanced exploitation
@app.route('/api/vault/search')
@auth_required
def api_search():
    query = request.args.get('q', '')
    user_id = request.user_data['user_id']
    
    if not query:
        return jsonify({'error': 'Query parameter required'}), 400
    
    conn = sqlite3.connect('vault.db')
    c = conn.cursor()
    
    # Another SQL injection opportunity with complex filtering
    try:
        # Vulnerable search with multiple bypass opportunities
        search_query = f"""
        SELECT title, content, access_level 
        FROM vault_entries 
        WHERE (title LIKE '%{query}%' OR content LIKE '%{query}%')
        AND (user_id = {user_id} OR access_level <= 3)
        """
        
        # Add some obfuscation
        search_query = search_query.replace('SELECT', 'SELECT/*search*/')
        
        c.execute(search_query)
        results = c.fetchall()
        
        return jsonify({
            'results': [{'title': r[0], 'content': r[1], 'access_level': r[2]} for r in results],
            'query': query
        })
        
    except sqlite3.Error as e:
        return jsonify({'error': f'Search error: {str(e)}', 'query': query}), 500
    finally:
        conn.close()

if __name__ == '__main__':
    init_db()
    print("🔐 The Vault CTF Challenge is starting...")
    print("📍 Challenge difficulty: EXTREMELY HARD")
    print("🎯 Multiple exploitation vectors available")
    print("🏁 Flag format: CTF{...}")
    app.run(debug=True, host='0.0.0.0', port=5000)
