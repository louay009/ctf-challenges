import os
from flask import Flask, request, send_from_directory, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('feedback.html')

@app.route('/feedback', methods=['POST'])
def feedback():
    feedback = request.form['feedback']
    # Insecure by design for challenge
    
    hello = os.system(f"echo {feedback} >> /var/www/feedback.txt")
    print(hello)
    return "Feedback received!"

@app.route('/static/images/<filename>')
def get_image(filename):
    return send_from_directory('/app/challenge/static/images', filename)

if __name__ == '__main__':
    app.run(debug=True)
.