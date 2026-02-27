import google.generativeai as genai
import os
import json
import typing_extensions as typing
from app.models import Sector, Priority
from app.config import settings

# Configure Gemini
api_key = settings.GEMINI_API_KEY
if api_key:
    genai.configure(api_key=api_key)

# Define the expected JSON schema using TypedDict
class ComplaintAnalysis(typing.TypedDict):
    department: str
    priority: str
    refined_description: str
    confidence: float

def analyze_complaint(name: str, description: str, location_text: str = None, image_path: str = None) -> ComplaintAnalysis:
    """
    Analyzes a complaint using Gemini AI to determine sector, priority, and Refined description.
    """
    if not api_key:
        print("WARNING: GEMINI_API_KEY not set. Using fallback.")
        return _fallback_response(description)

    try:
        model = genai.GenerativeModel('gemini-2.0-flash')

        prompt = f"""
        You are an expert Government Grievance Analyst for an Indian civic body.
        Your task is to analyze the following citizen complaint and extract structured information.

        Input Data:
        - Title: {name}
        - Description: {description}
        - Location Hint: {location_text if location_text else "Not provided"}
        
        Task:
        1. Classify the 'department' into one of these exact values: {', '.join([s.value for s in Sector])}.
           - If unclear, use "Others".
        2. Determine 'priority' based on urgency and public safety: {', '.join([p.value for p in Priority])}.
           - Critical: Immediate danger to life or major infrastructure failure.
           - High: severe inconvenience or health hazard.
           - Medium: Normal maintenance issues.
           - Low: Aesthetic or minor issues.
        3. Write a 'refined_description': A professional, clear summary of the issue (max 2 sentences) suitable for an official report.
        4. Provide a 'confidence' score (0.0 to 1.0) on your classification.

        Return ONLY a valid JSON object matching this structure:
        {{
            "department": "string",
            "priority": "string",
            "refined_description": "string",
            "confidence": number
        }}
        """

        content = [prompt]
        
        # If image is provided and exists, add it to the prompt
        if image_path:
            # Check if file exists basically
            real_path = image_path.lstrip("/") # Remove leading slash if present for local path join if needed
            # For this setup, we assume image_path from route is relative to root or absolute.
            # let's assume the route passes the full local path or we construct it.
            # In route we did: file_path = os.path.join(UPLOAD_DIR, filename)
            # But the route saves it to 'uploads/...' and stores '/uploads/...' in DB.
            # The analyze_complaint caller should ideally pass the absolute file system path.
            
            # We will handle the path check in the calling function or here. 
            # For now, let's assume the caller passes the correct file path.
            if os.path.exists(image_path):
                import PIL.Image
                img = PIL.Image.open(image_path)
                content.append(img)
            else:
                print(f"Image not found at {image_path}, proceeding with text only.")

        # Updated generation config for JSON response
        response = model.generate_content(
            content,
            generation_config={"response_mime_type": "application/json"}
        )

        try:
            result = json.loads(response.text)
            
            # Validate values against Enums (soft validation)
            dept = result.get("department", "Others")
            if dept not in [s.value for s in Sector]:
                dept = "Others"
                
            prio = result.get("priority", "Medium")
            if prio not in [p.value for p in Priority]:
                prio = "Medium"

            return {
                "department": dept,
                "priority": prio,
                "refined_description": result.get("refined_description", description),
                "confidence": result.get("confidence", 0.5)
            }

        except json.JSONDecodeError:
            print("Failed to parse Gemini response as JSON.")
            return _fallback_response(description)

    except Exception as e:
        print(f"Gemini Analysis Failed: {e}")
        return _fallback_response(description)

    return {
        "department": "Others",
        "priority": "Medium",
        "refined_description": original_desc,
        "confidence": 0.0
    }

def elaborate_description(description: str, image_path: str = None, location: str = None) -> str:
    """
    Elaborates the complaint description into professional English (handling Tanglish),
    incorporating details from the image if provided.
    """
    if not api_key:
        return description

    try:
        model = genai.GenerativeModel('gemini-2.0-flash')
        
        loc_str = f"Location: {location}" if location else ""
        
        if not description or description.strip() == "":
            prompt = f"""
            ACT AS a Civic Grievance Reporting System.
            
            CONTEXT:
            The user has provided an image of a civic issue (e.g., pothole, garbage, drainage) at {loc_str or 'an unspecified location'}.
            
            TASK:
            Generate a formal, detailed complaint description based *solely* on the visual evidence in the image.
            
            RULES:
            1. DIRECT OUTPUT ONLY. Do not say "Okay", "I can help", or "Here is the description".
            2. Describe the problem clearly (e.g., "A large pothole is visible...", "Garbage is piled up...").
            3. Mention the location if provided.
            4. If the image is unclear or irrelevant, state: "The image does not clearly show a civic grievance."
            """
        else:
            prompt = f"""
            You are a helpful assistant for a civic grievance platform.
            Your task is to rewrite the user's input into a clear, detailed, and professional complaint description in English.
            
            Input Text: "{description}"
            {loc_str}
            (The input may be in English, Tanglish, or other Indian languages mixed with English).

            Instructions:
            1. Translate/Transliterate if necessary to standard English.
            2. Expand on the issue professionally.
            3. Maintain the core meaning but make it suitable for official submission.
            4. If an image is provided, describe what you see in the image relevant to the complaint (e.g., size of pothole, amount of garbage, specific location markers) and weave it into the description.
            5. Return ONLY the elaborated text. No "Here is the rewritten text" prefixes. Do not add markdown formatting.
            """

        content = [prompt]
        if image_path and os.path.exists(image_path):
             import PIL.Image
             img = PIL.Image.open(image_path)
             content.append(img)
        
        response = model.generate_content(content)
        return response.text.strip()

    except Exception as e:
        print(f"Elaboration Failed: {e}")
        return description
