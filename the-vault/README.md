# The Vault - Extremely Hard CTF Web Challenge

## Challenge Overview

**Difficulty:** ⭐⭐⭐⭐⭐ (Extremely Hard)
**Category:** Web Exploitation
**Flag Format:** CTF{...}

"The Vault" is a sophisticated multi-stage web security challenge that tests advanced penetration testing skills across multiple domains.

## Challenge Description

You've discovered "The Vault" - a supposedly ultra-secure digital storage system. Your mission is to break through its multiple layers of security and extract the complete flag hidden across different components of the system.

The application claims to use:
- Military-grade encryption
- Secure authentication tokens  
- Role-based access control
- Advanced timing-resistant operations

But is it really as secure as it claims?

## Learning Objectives

This challenge covers advanced exploitation techniques including:

1. **Timing Attack Analysis** - Exploit timing vulnerabilities in custom crypto implementations
2. **Advanced SQL Injection** - Bypass multiple layers of filtering and encoding
3. **Server-Side Template Injection (SSTI)** - Exploit template rendering vulnerabilities
4. **Authentication Bypass** - Forge administrative tokens
5. **Race Condition Exploitation** - Exploit concurrent request vulnerabilities
6. **Information Disclosure** - Extract sensitive data from hidden endpoints

## Setup Instructions

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the application:
   ```bash
   python app.py
   ```

3. Access the challenge at: `http://localhost:5000`

## Exploitation Path Hints

The flag is split into 4 parts distributed across different vulnerabilities:

### Stage 1: Information Gathering
- Explore the application structure
- Identify hidden functionality and endpoints
- Look for developer comments and debug information

### Stage 2: Authentication Analysis  
- Analyze the custom token system
- Test for timing vulnerabilities in crypto operations
- Examine token generation and validation

### Stage 3: Privilege Escalation
- Exploit SQL injection with multiple bypass techniques
- Race condition in user registration
- Token manipulation for role elevation

### Stage 4: Advanced Exploitation
- Server-Side Template Injection in admin functions
- Access hidden administrative logs
- Extract final flag components

## Flag Components

- **Part 1:** Hidden in high-privilege vault entries
- **Part 2:** Stored in admin user data
- **Part 3:** Accessible through privilege escalation
- **Part 4:** Found in administrative system logs

## Technical Vulnerabilities

### 1. Timing Attack in Custom Crypto
```python
def _insecure_compare(self, a, b):
    # Timing leak allows signature forgery
    for i in range(len(a)):
        if a[i] != b[i]:
            return False
        time.sleep(0.001)  # Exploitable timing difference
    return True
```

### 2. SQL Injection with Encoding Bypass
```python
# Multiple bypass opportunities in authentication
encoded_username = base64.b64encode(username.encode()).decode()
query = f"SELECT * FROM users WHERE username = '{encoded_username}'"
decoded_query = query.replace(encoded_username, username)  # Vulnerability!
```

### 3. Race Condition in User Creation
```python
# Flawed locking mechanism allows duplicate user creation
with user_lock:
    time.sleep(0.1)  # Race condition window
    # Check and create user
```

### 4. Server-Side Template Injection
```python
# Admin debug console renders user input as template
template_code = request.form.get('template', '')
result = render_template_string(template_code)  # SSTI vulnerability
```

## Advanced Exploitation Techniques

### Timing Attack on Token Signatures
1. Craft partial signatures and measure response times
2. Use timing differences to determine correct signature bytes
3. Forge admin tokens through signature manipulation

### Multi-Stage SQL Injection
1. Bypass keyword filtering with encoding techniques
2. Exploit the encoding/decoding vulnerability
3. Use UNION-based injection to access admin data

### SSTI to RCE
1. Access admin debug console through privilege escalation
2. Exploit Jinja2 template injection
3. Use `{{ config }}` and `{{ request }}` objects for data extraction

### Race Condition Exploitation
1. Create multiple concurrent registration requests
2. Exploit timing window to create admin users
3. Use response timing to determine success

## Defense Mechanisms to Bypass

1. **Input Filtering** - Multiple keyword blacklists
2. **Encoding Protection** - Base64 encoding/decoding chains  
3. **Access Controls** - Role-based restrictions
4. **Rate Limiting** - Timing-based protections
5. **Error Handling** - Information disclosure through errors

## Solution Verification

Complete flag format: `CTF{m4st3r_of_w3b_h4ck1ng_ch4ll3ng3s}`

## Recommended Tools

- **Burp Suite** - For request manipulation and timing analysis
- **SQLMap** - For automated SQL injection (with custom payloads)
- **Python Scripts** - For timing attack automation
- **Browser DevTools** - For client-side analysis

## Additional Files

- `exploit_tools.py` - Helper scripts for exploitation
- `timing_attack.py` - Timing attack automation
- `payloads.txt` - SQL injection and SSTI payloads

## Difficulty Factors

- **Multiple Exploitation Stages** - Requires chaining vulnerabilities
- **Custom Crypto Implementation** - Non-standard timing attacks
- **Complex SQL Injection** - Multiple bypass techniques needed
- **Advanced SSTI** - Requires deep Jinja2 knowledge
- **Race Condition Timing** - Precise timing required

This challenge is designed for experienced CTF players and penetration testers who want to test their skills against a realistic, multi-layered security system.

## Credits

Challenge created for advanced CTF competition 2025.
Difficulty: Extremely Hard ⭐⭐⭐⭐⭐
