TO RUN LOCALLY:


PREREQUISITES: NODE.JS

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


Problem Statement:
In fast-moving digital payment apps like Paytm, millions of cash transfers happen every second. Fraudsters continuously change their tactics—using fake phone emulators, virtual locations, and odd hours of the night to bypass security.
Checking these security risks manually is too slow for normal checkout limits (which must take less than 2 milliseconds). At the same time, relying on just a single AI model can leave blind spots because different models excel at catching different types of fraudulent behavior.

The Solution: Guardian AI
Guardian AI acts as a supercharged safety layer on top of Paytm. When you select or design a transaction scenario and click "Analyze Transaction", the system does three things instantly:
Multi-Model Tournament: It runs the transaction through 6 different AI models at the same time (including XGBoost, Neural Networks, and Random Forests) and compares how accurate and fast each one is side-by-side.
Safety Trust Score (0–100): It grades the transaction's safety based on historical user behavior, device signatures, IP address records, and GPS locations.


Plain English Explanations (Explainable AI): Instead of keeping its decisions a secret, it lists the exact reasons—like unrecognized hardware or geographic offsets—pointing out why a transaction was approved, held for review, or blocked. It also generates a downloadable text compliance report.