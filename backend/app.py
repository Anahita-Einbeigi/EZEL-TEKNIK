from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail, Message
import sqlite3

app = Flask(__name__)
CORS(app)

# ----------------------------
# MAIL CONFIGURATION
# ----------------------------
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'dinmail@gmail.com'      # <-- ÄNDRA
app.config['MAIL_PASSWORD'] = 'din_app_password'       # <-- ÄNDRA
app.config['MAIL_DEFAULT_SENDER'] = 'dinmail@gmail.com'

mail = Mail(app)

# ----------------------------
# DATABASE
# ----------------------------
def init_db():
    conn = sqlite3.connect('reviews.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            rating INTEGER NOT NULL,
            comment TEXT NOT NULL,
            email TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# ----------------------------
# GET REVIEWS
# ----------------------------
@app.route('/reviews', methods=['GET'])
def get_reviews():
    conn = sqlite3.connect('reviews.db')
    c = conn.cursor()
    c.execute("SELECT * FROM reviews ORDER BY created_at DESC")
    rows = c.fetchall()
    conn.close()

    return jsonify([
        {
            "id": r[0],
            "rating": r[1],
            "comment": r[2],
            "email": r[3],
            "created_at": r[4]
        } for r in rows
    ])

# ----------------------------
# ADD REVIEW
# ----------------------------
@app.route('/reviews', methods=['POST'])
def add_review():
    data = request.json

    if not data.get("rating") or not data.get("comment") or not data.get("email"):
        return jsonify({"error": "All fields required"}), 400

    conn = sqlite3.connect('reviews.db')
    c = conn.cursor()
    c.execute(
        "INSERT INTO reviews (rating, comment, email) VALUES (?, ?, ?)",
        (data["rating"], data["comment"], data["email"])
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Review added"}), 201

# ----------------------------
# CONTACT FORM EMAIL
# ----------------------------
@app.route('/contact', methods=['POST'])
def send_contact_email():
    data = request.json

    name = data.get("name")
    email = data.get("email")
    phone = data.get("phone")
    message_text = data.get("message")

    if not name or not email or not message_text:
        return jsonify({"error": "All required fields must be filled"}), 400

    try:
        msg = Message(
            subject=f"New Contact Message from {name}",
            recipients=["info@ezel.se"],
            body=f"""
Name: {name}
Email: {email}
Phone: {phone}

Message:
{message_text}
"""
        )

        mail.send(msg)

        return jsonify({"message": "Email sent successfully"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)
