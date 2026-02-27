import random
from app.models import Sector, Priority

def predict_sector(text: str, image_url: str = None) -> tuple[Sector, float]:
    """
    Mock AI service to predict sector based on text and image.
    Returns a tuple of (Sector, confidence_score).
    """
    text_lower = text.lower()
    
    if "road" in text_lower or "pothole" in text_lower or "traffic" in text_lower:
        return Sector.ROADS, 0.95
    elif "water" in text_lower or "leak" in text_lower or "pipe" in text_lower:
        return Sector.WATER, 0.92
    elif "light" in text_lower or "electricity" in text_lower or "power" in text_lower:
        return Sector.ELECTRICITY, 0.88
    elif "garbage" in text_lower or "trash" in text_lower or "clean" in text_lower or "sanitation" in text_lower:
        return Sector.SANITATION, 0.90
        
    # Default/Fallback
    return Sector.OTHERS, 0.60

def predict_priority(text: str, image_url: str = None) -> Priority:
    """
    Mock AI service to predict priority based on text.
    """
    text_lower = text.lower()
    
    if "danger" in text_lower or "accident" in text_lower or "fire" in text_lower or "urgent" in text_lower:
        return Priority.CRITICAL
    elif "high" in text_lower or "severe" in text_lower or "blocked" in text_lower:
        return Priority.HIGH
    
    # Randomly assign Medium or Low if no keywords found for demo variety
    return random.choice([Priority.MEDIUM, Priority.LOW])
