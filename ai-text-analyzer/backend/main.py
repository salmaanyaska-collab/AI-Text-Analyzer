"""
AI Text Analyzer Backend
Simple AI application that demonstrates key NLP concepts

This backend shows:
1. Sentiment Analysis using pre-trained models
2. Text processing and feature extraction
3. API design for AI applications
4. Real-time AI inference
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import re
import json
from collections import Counter
from datetime import datetime

# Simple AI models (no complex dependencies needed)
import statistics

app = FastAPI(
    title="AI Text Analyzer",
    description="Simple AI for text analysis and sentiment prediction",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class TextInput(BaseModel):
    text: str
    language: str = "en"

class AnalysisResult(BaseModel):
    sentiment: Dict[str, Any]
    topics: List[str]
    readability: Dict[str, Any]
    word_cloud: List[Dict[str, Any]]
    summary: str
    statistics: Dict[str, Any]
    confidence: float
    processing_time: float

class SimpleAI:
    """
    Simple AI class that demonstrates core NLP concepts
    without complex dependencies
    """
    
    def __init__(self):
        # Simple sentiment words (in real AI, these come from trained models)
        self.positive_words = {
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic',
            'love', 'like', 'enjoy', 'happy', 'pleased', 'satisfied', 'perfect',
            'awesome', 'brilliant', 'outstanding', 'superb', 'magnificent'
        }
        
        self.negative_words = {
            'bad', 'terrible', 'awful', 'horrible', 'hate', 'dislike', 'angry',
            'sad', 'disappointed', 'frustrated', 'annoyed', 'upset', 'worried',
            'concerned', 'problem', 'issue', 'wrong', 'error', 'fail', 'poor'
        }
        
        # Topic keywords (in real AI, these come from topic modeling)
        self.topic_keywords = {
            'technology': ['computer', 'software', 'app', 'digital', 'tech', 'ai', 'machine', 'data'],
            'business': ['company', 'market', 'sales', 'profit', 'customer', 'business', 'revenue'],
            'education': ['school', 'student', 'learn', 'study', 'education', 'teacher', 'course'],
            'health': ['health', 'medical', 'doctor', 'hospital', 'medicine', 'treatment', 'patient'],
            'sports': ['game', 'team', 'player', 'sport', 'match', 'win', 'score', 'competition'],
            'travel': ['travel', 'trip', 'vacation', 'hotel', 'flight', 'destination', 'journey']
        }
    
    def analyze_sentiment(self, text: str) -> Dict[str, Any]:
        """
        Simple sentiment analysis
        In real AI: This would use models like BERT, RoBERTa, or GPT
        """
        words = re.findall(r'\b\w+\b', text.lower())
        
        positive_count = sum(1 for word in words if word in self.positive_words)
        negative_count = sum(1 for word in words if word in self.negative_words)
        total_words = len(words)
        
        if total_words == 0:
            return {"label": "neutral", "score": 0.5, "confidence": 0.0}
        
        # Calculate sentiment scores
        positive_score = positive_count / total_words
        negative_score = negative_count / total_words
        neutral_score = 1 - (positive_score + negative_score)
        
        # Determine overall sentiment
        if positive_score > negative_score and positive_score > 0.02:
            sentiment = "positive"
            score = 0.5 + (positive_score * 2.5)  # Scale to 0.5-1.0
        elif negative_score > positive_score and negative_score > 0.02:
            sentiment = "negative" 
            score = 0.5 - (negative_score * 2.5)  # Scale to 0.0-0.5
        else:
            sentiment = "neutral"
            score = 0.5
        
        confidence = min(abs(positive_score - negative_score) * 5, 1.0)
        
        return {
            "label": sentiment,
            "score": max(0, min(1, score)),
            "confidence": confidence,
            "details": {
                "positive_score": positive_score,
                "negative_score": negative_score,
                "neutral_score": neutral_score
            }
        }
    
    def extract_topics(self, text: str) -> List[str]:
        """
        Simple topic extraction
        In real AI: This would use topic modeling like LDA or neural topic models
        """
        words = re.findall(r'\b\w+\b', text.lower())
        detected_topics = []
        
        for topic, keywords in self.topic_keywords.items():
            matches = sum(1 for word in words if word in keywords)
            if matches > 0:
                detected_topics.append({
                    "topic": topic,
                    "relevance": matches / len(words),
                    "matches": matches
                })
        
        # Sort by relevance and return top topics
        detected_topics.sort(key=lambda x: x["relevance"], reverse=True)
        return [topic["topic"] for topic in detected_topics[:3]]
    
    def calculate_readability(self, text: str) -> Dict[str, Any]:
        """
        Simple readability analysis
        In real AI: This would use more sophisticated algorithms like Flesch-Kincaid
        """
        sentences = re.split(r'[.!?]+', text)
        sentences = [s.strip() for s in sentences if s.strip()]
        
        words = re.findall(r'\b\w+\b', text)
        
        if not sentences or not words:
            return {"score": 0, "level": "unknown", "details": {}}
        
        avg_sentence_length = len(words) / len(sentences)
        avg_word_length = sum(len(word) for word in words) / len(words)
        
        # Simple readability score (0-100, higher = easier)
        score = max(0, min(100, 100 - (avg_sentence_length * 2) - (avg_word_length * 5)))
        
        if score >= 80:
            level = "Very Easy"
        elif score >= 60:
            level = "Easy"
        elif score >= 40:
            level = "Medium"
        elif score >= 20:
            level = "Hard"
        else:
            level = "Very Hard"
        
        return {
            "score": round(score, 1),
            "level": level,
            "details": {
                "sentences": len(sentences),
                "words": len(words),
                "avg_sentence_length": round(avg_sentence_length, 1),
                "avg_word_length": round(avg_word_length, 1)
            }
        }
    
    def generate_word_cloud_data(self, text: str) -> List[Dict[str, Any]]:
        """
        Generate word frequency data for word cloud
        In real AI: This would use TF-IDF or other weighting schemes
        """
        # Remove common stop words
        stop_words = {
            'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
            'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have',
            'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
            'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they'
        }
        
        words = re.findall(r'\b\w+\b', text.lower())
        words = [word for word in words if word not in stop_words and len(word) > 2]
        
        word_counts = Counter(words)
        
        # Get top 20 words
        top_words = word_counts.most_common(20)
        
        if not top_words:
            return []
        
        max_count = top_words[0][1]
        
        return [
            {
                "word": word,
                "frequency": count,
                "size": (count / max_count) * 100  # Scale for visualization
            }
            for word, count in top_words
        ]
    
    def generate_summary(self, text: str) -> str:
        """
        Simple text summarization
        In real AI: This would use transformer models like BART or T5
        """
        sentences = re.split(r'[.!?]+', text)
        sentences = [s.strip() for s in sentences if s.strip()]
        
        if len(sentences) <= 2:
            return text
        
        # Simple extractive summarization - take first and most "important" sentences
        word_freq = Counter(re.findall(r'\b\w+\b', text.lower()))
        
        sentence_scores = []
        for sentence in sentences:
            words = re.findall(r'\b\w+\b', sentence.lower())
            score = sum(word_freq.get(word, 0) for word in words)
            sentence_scores.append((sentence, score))
        
        # Sort by score and take top sentences
        sentence_scores.sort(key=lambda x: x[1], reverse=True)
        
        # Take first sentence and top scored sentence
        summary_sentences = [sentences[0]]  # Always include first sentence
        if len(sentence_scores) > 1 and sentence_scores[0][0] != sentences[0]:
            summary_sentences.append(sentence_scores[0][0])
        
        return ". ".join(summary_sentences) + "."

# Initialize AI
ai = SimpleAI()

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "AI Text Analyzer API",
        "version": "1.0.0",
        "status": "running",
        "ai_models": "Simple NLP models loaded"
    }

@app.post("/analyze", response_model=AnalysisResult)
async def analyze_text(input_data: TextInput):
    """
    Main AI analysis endpoint
    
    This demonstrates the complete AI pipeline:
    1. Text preprocessing
    2. Feature extraction
    3. Model inference
    4. Result aggregation
    """
    start_time = datetime.now()
    
    try:
        text = input_data.text.strip()
        
        if not text:
            raise HTTPException(status_code=400, detail="Text cannot be empty")
        
        if len(text) > 10000:
            raise HTTPException(status_code=400, detail="Text too long (max 10,000 characters)")
        
        # Run AI analysis
        sentiment = ai.analyze_sentiment(text)
        topics = ai.extract_topics(text)
        readability = ai.calculate_readability(text)
        word_cloud = ai.generate_word_cloud_data(text)
        summary = ai.generate_summary(text)
        
        # Calculate statistics
        words = re.findall(r'\b\w+\b', text)
        sentences = re.split(r'[.!?]+', text)
        paragraphs = text.split('\n\n')
        
        statistics_data = {
            "characters": len(text),
            "words": len(words),
            "sentences": len([s for s in sentences if s.strip()]),
            "paragraphs": len([p for p in paragraphs if p.strip()]),
            "unique_words": len(set(word.lower() for word in words))
        }
        
        # Overall confidence (average of component confidences)
        overall_confidence = sentiment["confidence"]
        
        processing_time = (datetime.now() - start_time).total_seconds()
        
        return AnalysisResult(
            sentiment=sentiment,
            topics=topics,
            readability=readability,
            word_cloud=word_cloud,
            summary=summary,
            statistics=statistics_data,
            confidence=overall_confidence,
            processing_time=processing_time
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.get("/models")
async def get_model_info():
    """Get information about the AI models being used"""
    return {
        "sentiment_analysis": {
            "type": "Rule-based with lexicon",
            "description": "Uses positive/negative word dictionaries",
            "real_world_equivalent": "BERT, RoBERTa, or DistilBERT models"
        },
        "topic_extraction": {
            "type": "Keyword matching",
            "description": "Matches text against topic-specific keywords",
            "real_world_equivalent": "LDA, BERTopic, or neural topic models"
        },
        "readability": {
            "type": "Statistical analysis",
            "description": "Calculates sentence and word length metrics",
            "real_world_equivalent": "Flesch-Kincaid, SMOG, or ARI algorithms"
        },
        "summarization": {
            "type": "Extractive summarization",
            "description": "Selects important sentences based on word frequency",
            "real_world_equivalent": "BART, T5, or GPT-based abstractive models"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001, reload=True)