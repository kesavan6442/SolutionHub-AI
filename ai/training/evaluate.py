import joblib
import pandas as pd
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report, confusion_matrix

def evaluate_model():
    print("Loading test dataset and trained model...")
    test_df = pd.read_csv("ai/dataset/test.csv")
    classifier = joblib.load("ai/model/classifier.pkl")
    vectorizer = joblib.load("ai/model/vectorizer.pkl")

    X_test = vectorizer.transform(test_df['cleaned_text'])
    y_test = test_df['category']

    y_pred = classifier.predict(X_test)

    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred, average='weighted', zero_division=0)
    recall = recall_score(y_test, y_pred, average='weighted', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)

    print("\n" + "=" * 50)
    print("      SOLUTIONHUB AI — ML MODEL EVALUATION RESULTS")
    print("=" * 50)
    print(f"Accuracy:  {accuracy * 100:.2f}%")
    print(f"Precision: {precision * 100:.2f}%")
    print(f"Recall:    {recall * 100:.2f}%")
    print(f"F1 Score:  {f1 * 100:.2f}%")
    print("=" * 50 + "\n")

    print("CLASSIFICATION REPORT:\n")
    print(classification_report(y_test, y_pred, zero_division=0))

    cm = confusion_matrix(y_test, y_pred)
    print("CONFUSION MATRIX SHAPE:", cm.shape)

if __name__ == "__main__":
    evaluate_model()
