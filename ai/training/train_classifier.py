import os
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import SGDClassifier
from sklearn.calibration import CalibratedClassifierCV
from preprocess import load_and_preprocess

def train_and_save_model():
    print("Loading and preprocessing dataset...")
    train_df, test_df = load_and_preprocess("ai/dataset/challenges.csv", test_size=0.2, random_state=42)

    train_df.to_csv("ai/dataset/train.csv", index=False)
    test_df.to_csv("ai/dataset/test.csv", index=False)
    print(f"Saved dataset split: {len(train_df)} train, {len(test_df)} test.")

    print("Fitting TF-IDF Vectorizer...")
    vectorizer = TfidfVectorizer(
        stop_words='english',
        ngram_range=(1, 2),
        min_df=1,
        max_df=0.8,
        sublinear_tf=True
    )
    
    X_train = vectorizer.fit_transform(train_df['cleaned_text'])
    y_train = train_df['category']

    print("Training SGD Log-Loss Classifier...")
    classifier = SGDClassifier(loss='log_loss', alpha=1e-4, max_iter=1000, random_state=42)
    classifier.fit(X_train, y_train)

    os.makedirs("ai/model", exist_ok=True)
    joblib.dump(classifier, "ai/model/classifier.pkl")
    joblib.dump(vectorizer, "ai/model/vectorizer.pkl")
    print("Model and Vectorizer saved successfully in ai/model/")

if __name__ == "__main__":
    train_and_save_model()
