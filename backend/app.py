import os
import json
import google.generativeai as genai
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Configure the Gemini API
api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    print("Error: GEMINI_API_KEY is not set in the .env file.")
    exit()

try:
    genai.configure(api_key=api_key)
    # Using gemini-1.5-flash for speed and JSON reliability
    model = genai.GenerativeModel('gemini-2.5-flash') 
except Exception as e:
    print(f"Error configuring Gemini API: {e}")
    exit()

# Initialize Flask app with correct folders for templates and static files
app = Flask(__name__, template_folder='templates', static_folder='static')
CORS(app)

# Route to serve the main frontend page
@app.route('/')
def home():
    return render_template('index.html')

# API endpoint to generate the plan
@app.route('/generate-plan', methods=['POST'])
def generate_plan():
    if not request.json or 'goal' not in request.json:
        return jsonify({"error": "Missing 'goal' in request body"}), 400

    user_goal = request.json['goal']

    # A strict prompt to ensure valid JSON output
    prompt = f"""
    You are an expert project manager. Break down this goal into a detailed, actionable plan.

    Goal: "{user_goal}"

    Respond ONLY with a valid JSON object. Do not include any markdown formatting (like ```json), explanatory text, or notes outside the JSON object.
    
    The JSON structure must be:
    {{
        "goal": "The original goal",
        "tasks": [
            {{
                "task_id": 1,
                "title": "Concise task title",
                "description": "Detailed description of the task",
                "estimated_duration": "e.g., '2 hours', '3 days'",
                "dependencies": [TB] // List of task_ids that must be done before this one. Empty list [] if none.
            }}
        ]
    }}
    Ensure the tasks are in a logical order and dependencies are correct.
    """

    try:
        response = model.generate_content(prompt)
        
        # Clean the response text to remove any potential markdown
        cleaned_text = response.text.strip()
        if cleaned_text.startswith("```json"):
            cleaned_text = cleaned_text[7:]
        if cleaned_text.startswith("```"):
            cleaned_text = cleaned_text[3:]
        if cleaned_text.endswith("```"):
            cleaned_text = cleaned_text[:-3]
        
        cleaned_text = cleaned_text.strip()

        # Parse the string into a Python dictionary
        plan_data = json.loads(cleaned_text)
        
        return jsonify(plan_data)

    except json.JSONDecodeError:
        print(f"JSON Decode Error. Raw response: {response.text}")
        return jsonify({"error": "AI response was not valid JSON. Please try again."}), 500
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

if __name__ == '__main__':
    # Host on 0.0.0.0 makes it accessible on your local network
    app.run(host='0.0.0.0', port=5000, debug=True)