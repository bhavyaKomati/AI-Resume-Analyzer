from flask import Flask, request, jsonify
from flask_cors import CORS
from pypdf import PdfReader

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "Python AI service is working!"


@app.route("/analyze", methods=["POST"])
def analyze_resume():

    if "resume" not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400

    resume = request.files["resume"]

    try:
        reader = PdfReader(resume)

        text = ""

        for page in reader.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text + "\n"

        text_lower = text.lower()

        # Skills we are checking
        skills = [
            "python",
            "java",
            "javascript",
            "react",
            "node.js",
            "node",
            "mongodb",
            "sql",
            "html",
            "css",
            "machine learning",
            "git",
            "docker",
            "aws"
        ]

        skills_found = []

        for skill in skills:
            if skill in text_lower:
                skills_found.append(skill)

        # Skills expected by our analyzer
        important_skills = [
            "python",
            "javascript",
            "react",
            "node.js",
            "mongodb",
            "sql",
            "git",
            "docker",
            "aws"
        ]

        missing_skills = [
            skill for skill in important_skills
            if skill not in text_lower
        ]

        # Simple ATS score
        if len(important_skills) > 0:
            ats_score = round(
                (len(skills_found) / len(important_skills)) * 100
            )
        else:
            ats_score = 0

        suggestions = []

        if "project" not in text_lower:
            suggestions.append(
                "Add projects to your resume."
            )

        if "experience" not in text_lower and "internship" not in text_lower:
            suggestions.append(
                "Add internship or work experience."
            )

        if "skills" not in text_lower:
            suggestions.append(
                "Add a dedicated Skills section."
            )

        if len(missing_skills) > 0:
            suggestions.append(
                "Consider adding relevant skills such as: "
                + ", ".join(missing_skills[:5])
            )

        if not suggestions:
            suggestions.append(
                "Your resume contains the important sections and skills."
            )

        return jsonify({
            "ats_score": ats_score,
            "skills_found": skills_found,
            "missing_skills": missing_skills,
            "suggestions": suggestions
        })

    except Exception as e:

        print("Error:", e)

        return jsonify({
            "error": "Could not analyze the resume"
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=8000,
        debug=True
    )