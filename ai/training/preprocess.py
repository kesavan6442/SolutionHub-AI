import pandas as pd
import re
from sklearn.model_selection import train_test_split

def clean_text(text: str) -> str:
    if not isinstance(text, str):
        return ""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def load_and_preprocess(csv_path: str = "ai/dataset/challenges.csv", test_size: float = 0.2, random_state: int = 42):
    df = pd.read_csv(csv_path)
    df['cleaned_text'] = df['text'].apply(clean_text)
    
    train_df, test_df = train_test_split(
        df, 
        test_size=test_size, 
        random_state=random_state, 
        stratify=df['category']
    )
    
    return train_df, test_df
