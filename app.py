from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


def caesar_cipher(text, shift, mode):
    result = ""

    if mode == "decrypt":
        shift = -shift

    for char in text:
        if char.isalpha():
            start = ord('A') if char.isupper() else ord('a')
            result += chr((ord(char) - start + shift) % 26 + start)
        else:
            result += char

    return result


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/process", methods=["POST"])
def process():
    data = request.get_json()

    text = data.get("text", "")
    shift = int(data.get("shift", 0))
    mode = data.get("mode", "encrypt")

    output = caesar_cipher(text, shift, mode)

    return jsonify({
        "success": True,
        "result": output
    })


if __name__ == "__main__":
    app.run(debug=True)