# Smart Task Planner

A web application that uses Google's Gemini AI to break down high-level goals into structured, actionable task plans with timelines and dependencies.

## 🚀 Features

-   **AI-Powered Planning:** Leverages Google's Gemini 2.5 Flash model to generate comprehensive task plans from a single goal statement
-   **Structured Output:** Provides detailed breakdown of tasks with descriptions, estimated durations, and dependencies
-   **Clean Interface:** Simple and intuitive web interface for goal input and plan visualization
-   **Real-time Processing:** Fast AI response with loading indicators for better user experience

## 🛠️ Technical Stack

-   **Backend:** Python 3.7+, Flask
-   **AI Integration:** Google Generative AI (Gemini 2.5 Flash)
-   **Frontend:** HTML5, CSS3, Vanilla JavaScript
-   **Environment Management:** python-dotenv

## 📁 Project Structure

```
Smart Task Planner/
├── backend/
│   ├── app.py              # Flask application and API endpoints
│   ├── requirements.txt    # Python dependencies
│   ├── templates/
│   │   └── index.html      # Main HTML template
│   └── static/
│       ├── styles.css      # CSS styling
│       └── script.js       # Frontend JavaScript
├── .gitignore             # Git ignore rules
└── README.md              # Project documentation
```

## 🚀 Quick Start

### Prerequisites

-   Python 3.7 or higher
-   `pip` for Python package management
-   A modern web browser
-   Google Gemini API key (free from [Google AI Studio](https://aistudio.google.com/))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/smart-task-planner.git
   cd smart-task-planner
   ```

2. **Set up the backend:**
   ```bash
   cd backend
   
   # Create virtual environment (recommended)
   python -m venv venv
   
   # Activate virtual environment
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   
   # Install dependencies
   pip install -r requirements.txt
   ```

3. **Configure environment variables:**
   Create a `.env` file in the `backend` directory:
   ```bash
   # backend/.env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the application:**
   ```bash
   python app.py
   ```
   
   The application will be available at `http://localhost:5000`

---

## 📖 How to Use

1. **Enter your goal:** Type a high-level goal in the input field (e.g., "Learn to play guitar in 6 months", "Plan a wedding", "Start a small business")
2. **Generate plan:** Click the "Generate Plan" button
3. **View results:** The AI will break down your goal into actionable tasks with:
   - Task titles and descriptions
   - Estimated durations
   - Task dependencies
   - Logical execution order

## 🔧 API Documentation

### Endpoint: `POST /generate-plan`

**Description:** Converts a high-level goal into a structured task plan using AI.

**Request:**
```json
{
  "goal": "Your goal description here"
}
```

**Success Response:**
```json
{
  "goal": "Original goal text",
  "tasks": [
    {
      "task_id": 1,
      "title": "Task title",
      "description": "Detailed task description",
      "estimated_duration": "2 hours",
      "dependencies": []
    }
  ]
}
```

**Error Response:**
```json
{
  "error": "Error message description"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google AI Studio](https://aistudio.google.com/) for providing the Gemini API
- [Flask](https://flask.palletsprojects.com/) for the web framework
- The open-source community for inspiration and tools