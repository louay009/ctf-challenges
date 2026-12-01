require 'sinatra'
require 'ruby-saml'
require 'securerandom'

set :port, 3000
set :bind, '0.0.0.0'
use Rack::Session::Cookie, secret: SecureRandom.random_bytes(32)

# User database (in production, use a real database)
USERS = {
  'player@casino.ctf' => { role: 'player', balance: 100 },
  'vip@casino.ctf' => { role: 'vip', balance: 10000 },
  'admin@casino.ctf' => { role: 'admin', balance: 999999 }
}

# SAML Settings
def saml_settings
  settings = OneLogin::RubySaml::Settings.new
  
  # Service Provider (Casino App)
  settings.assertion_consumer_service_url = "http://localhost:3000/saml/acs"
  settings.issuer = "casino.ctf"
  settings.name_identifier_format = "urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"
  
  # Identity Provider (Mock IdP)
  settings.idp_sso_target_url = "http://localhost:8080/sso"
  settings.idp_cert_fingerprint = "4D:D5:B5:A0:7C:1F:9F:5B:2E:9A:9E:F6:7A:3D:8B:1C:2E:4F:6A:8D"
  settings.idp_cert_fingerprint_algorithm = "http://www.w3.org/2000/09/xmldsig#sha1"
  
  # Security settings - intentionally weak for CTF challenge
  settings.security[:authn_requests_signed] = false
  settings.security[:logout_requests_signed] = false
  settings.security[:logout_responses_signed] = false
  settings.security[:metadata_signed] = false
  settings.security[:want_assertions_signed] = false
  settings.security[:want_assertions_encrypted] = false
  settings.security[:digest_method] = XMLSecurity::Document::SHA1
  settings.security[:signature_method] = XMLSecurity::Document::RSA_SHA1
  
  settings
end

# Home page
get '/' do
  if session[:user]
    redirect '/dashboard'
  else
    erb :index
  end
end

# Dashboard
get '/dashboard' do
  unless session[:user]
    redirect '/'
  end
  
  user_email = session[:user]
  user_data = USERS[user_email] || { role: 'guest', balance: 0 }
  
  erb :dashboard, locals: { email: user_email, user: user_data }
end

# SAML Login Initiation
get '/saml/login' do
  request = OneLogin::RubySaml::Authrequest.new
  redirect request.create(saml_settings)
end

# SAML Assertion Consumer Service
post '/saml/acs' do
  response = OneLogin::RubySaml::Response.new(params[:SAMLResponse], settings: saml_settings)
  
  begin
    # For CTF: We're intentionally NOT validating signatures strictly
    # This allows players to craft their own SAML responses
    # The vulnerability is in how XML namespaces can be manipulated
    
    # Just check if we can parse it and extract a NameID
    if response.nameid && !response.nameid.empty?
      session[:user] = response.nameid
      redirect '/dashboard'
    else
      @error = "SAML validation failed: No NameID found"
      erb :error
    end
  rescue => e
    @error = "Exception during SAML processing: #{e.message}"
    erb :error
  end
end

# Vault (Admin only)
get '/vault' do
  unless session[:user]
    halt 403, "Access Denied: Authentication required"
  end
  
  user_data = USERS[session[:user]]
  
  unless user_data && user_data[:role] == 'admin'
    halt 403, "Access Denied: Admin privileges required"
  end
  
  @flag = File.read('/app/flag/flag.txt') rescue "CTF{flag_file_not_found}"
  erb :vault
end

# Logout
get '/logout' do
  session.clear
  redirect '/'
end

# Metadata endpoint for reference
get '/saml/metadata' do
  content_type 'application/xml'
  meta = OneLogin::RubySaml::Metadata.new
  meta.generate(saml_settings)
end

__END__

@@index
<!DOCTYPE html>
<html>
<head>
  <title>🎰 SAML Roulette Casino</title>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .container {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      text-align: center;
      max-width: 500px;
    }
    h1 {
      font-size: 3em;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
    }
    .tagline {
      font-style: italic;
      margin: 20px 0;
      opacity: 0.9;
    }
    .button {
      display: inline-block;
      padding: 15px 30px;
      margin: 10px;
      background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
      color: white;
      text-decoration: none;
      border-radius: 50px;
      font-weight: bold;
      transition: transform 0.2s;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }
    .button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.3);
    }
    .info {
      margin-top: 30px;
      font-size: 0.9em;
      opacity: 0.8;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎰 SAML Roulette</h1>
    <p class="tagline">"The Hacker Always Wins"</p>
    <p>Welcome to the most exclusive casino in cyberspace!</p>
    
    <a href="/saml/login" class="button">🎫 SSO Login (SAML)</a>
    
    <div class="info">
      <p><strong>Players:</strong> player@casino.ctf, vip@casino.ctf, admin@casino.ctf</p>
      <p>🎯 Challenge: Access the admin vault!</p>
      <p>💡 Hint: Check <a href="http://localhost:8080/FederationMetadata/2007-06/FederationMetadata.xml" style="color: #fff;">Federation Metadata</a></p>
    </div>
  </div>
</body>
</html>

@@dashboard
<!DOCTYPE html>
<html>
<head>
  <title>Dashboard - SAML Roulette Casino</title>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
    }
    h1 { margin-top: 0; }
    .user-info {
      background: rgba(255, 255, 255, 0.2);
      padding: 20px;
      border-radius: 10px;
      margin: 20px 0;
    }
    .role-badge {
      display: inline-block;
      padding: 5px 15px;
      border-radius: 20px;
      font-weight: bold;
      margin-left: 10px;
    }
    .role-player { background: #4CAF50; }
    .role-vip { background: #FF9800; }
    .role-admin { background: #f44336; }
    .button {
      display: inline-block;
      padding: 10px 20px;
      margin: 10px 5px;
      background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
      color: white;
      text-decoration: none;
      border-radius: 50px;
      font-weight: bold;
      transition: transform 0.2s;
    }
    .button:hover {
      transform: translateY(-2px);
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🎰 Dashboard</h1>
    
    <div class="user-info">
      <p><strong>Email:</strong> <%= email %></p>
      <p><strong>Role:</strong> <span class="role-badge role-<%= user[:role] %>"><%= user[:role].upcase %></span></p>
      <p><strong>Balance:</strong> $<%= user[:balance] %></p>
    </div>
    
    <% if user[:role] == 'admin' %>
      <a href="/vault" class="button">🔐 Access Vault</a>
    <% else %>
      <p>⚠️ You need admin privileges to access the vault!</p>
    <% end %>
    
    <a href="/logout" class="button">Logout</a>
  </div>
</body>
</html>

@@vault
<!DOCTYPE html>
<html>
<head>
  <title>The Vault - SAML Roulette Casino</title>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      text-align: center;
    }
    .flag-box {
      background: rgba(255, 215, 0, 0.2);
      border: 3px solid gold;
      padding: 30px;
      border-radius: 15px;
      margin: 30px 0;
      font-size: 1.5em;
      font-family: monospace;
      word-break: break-all;
    }
    h1 {
      font-size: 3em;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🏆 THE VAULT</h1>
    <p>Congratulations! You've successfully exploited the SAML vulnerability!</p>
    
    <div class="flag-box">
      <%= @flag %>
    </div>
    
    <p>You've mastered:</p>
    <ul style="text-align: left; display: inline-block;">
      <li>XML Round-trip attacks</li>
      <li>Namespace confusion</li>
      <li>SAML signature bypass</li>
      <li>WS-Federation metadata abuse</li>
    </ul>
  </div>
</body>
</html>

@@error
<!DOCTYPE html>
<html>
<head>
  <title>Error - SAML Roulette Casino</title>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 50px auto;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 40px;
      text-align: center;
    }
    .error {
      background: rgba(255, 0, 0, 0.3);
      padding: 20px;
      border-radius: 10px;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>❌ Error</h1>
    <div class="error">
      <%= @error %>
    </div>
    <a href="/" style="color: white;">Back to Home</a>
  </div>
</body>
</html>