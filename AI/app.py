
from flask import Flask, request
from flask_cors import CORS

import pandas as pd
import numpy as np
import joblib
import json

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel

# =====================================================
# FLASK
# =====================================================

app = Flask(__name__)
CORS(app)

# =====================================================
# LOAD STOPWORDS
# =====================================================

file_stopword = 'vietnamese-stopwords.txt'

with open(file_stopword, "r", encoding="utf-8") as my_file:
    data = my_file.read()

stop_words = data.split("\n")

# =====================================================
# LOAD RECOMMEND DATASET
# =====================================================

dataset = pd.read_csv(
    "all_data_after_deduplication.csv"
)

dataset = dataset.fillna('')

# =====================================================
# TF-IDF RECOMMENDATION
# =====================================================

tfidf_vectorizer = TfidfVectorizer(
    stop_words=stop_words
)

tfidf_matrix = tfidf_vectorizer.fit_transform(
    dataset['title']
    + dataset['description']
    + dataset['province']
)

# =====================================================
# LOAD PRICE MODEL
# =====================================================

price_model = joblib.load(
    "random_forest_house_price.pkl"
)

with open("economic_data.json", "r", encoding="utf-8") as f:
    economic_data = json.load(f)
# =====================================================
# TEXT PREPROCESS
# =====================================================

def preprocess_text(text):

    words = text.split(' ')

    filtered_tokens = [
        word for word in words
        if word not in stop_words
    ]

    return ' '.join(filtered_tokens)

# =====================================================
# RECOMMEND API
# =====================================================

@app.route("/get")
def get_bot_response():

    user_profile_text = request.args.get('msg')

    preprocessed_profile = preprocess_text(
        user_profile_text
    )

    user_profile = tfidf_vectorizer.transform(
        [preprocessed_profile]
    )

    cosine_similarities = linear_kernel(
        tfidf_matrix,
        user_profile
    ).flatten()

    sorted_houses = sorted(
        list(enumerate(cosine_similarities)),
        key=lambda x: x[1],
        reverse=True
    )

    if sorted_houses[0][1] > 0.99:

        top_indices = [
            index
            for index, score in sorted_houses[1:11]
        ]

    else:

        top_indices = [
            index
            for index, score in sorted_houses[:10]
        ]

    rs = dataset.loc[top_indices].to_dict(
        orient='records'
    )

    rs = json.dumps(
        rs,
        ensure_ascii=False
    )

    return rs

# =====================================================
# POST RECOMMEND API
# =====================================================

@app.route('/post_data', methods=['POST'])
def post_data():

    try:

        title = request.json['title']
        description = request.json['description']
        province = request.json['province']

        preprocessed_profile = preprocess_text(
            title + description + province
        )

        user_profile = tfidf_vectorizer.transform(
            [preprocessed_profile]
        )

        cosine_similarities = linear_kernel(
            tfidf_matrix,
            user_profile
        ).flatten()

        sorted_houses = sorted(
            list(enumerate(cosine_similarities)),
            key=lambda x: x[1],
            reverse=True
        )

        if sorted_houses[0][1] > 0.99:

            top_indices = [
                index
                for index, score in sorted_houses[1:11]
            ]

        else:

            top_indices = [
                index
                for index, score in sorted_houses[:10]
            ]

        rs = dataset.loc[top_indices].to_dict(
            orient='records'
        )

        rs = json.dumps(
            rs,
            ensure_ascii=False
        )

        return rs

    except Exception as e:

        response = {
            'status': 'error',
            'message': str(e)
        }

        return json.dumps(response), 400

# =====================================================
# AI VALUATION API
# =====================================================

@app.route('/predict', methods=['POST'])
def predict_price():

    try:

        data = request.json

        input_data = pd.DataFrame([{

            'log_area': np.log1p(
                float(data['area'])
            ),

            'floor_count': float(
                data['floor_count']
            ),

            'frontage_width': float(
                data['frontage_width']
            ),

            'bedroom_count': int(
                data['bedroom_count']
            ),

            'bathroom_count': int(
                data['bathroom_count']
            ),

            'road_width': int(
                data['road_width']
            ),

            'car_access_score': float(
                data['car_access_score']
            ),

            'interior_score': float(
                data['interior_score']
            ),

            'district_name': data['district_name'],

            'house_segment': data['house_segment'],

            'exports_lag6': economic_data['exports_lag6'], 'manufacturing_pmi_lag3': economic_data['manufacturing_pmi_lag3'], 'inflation_cpi_lag3': economic_data['inflation_cpi_lag3'], 'balance_of_trade_lag6': economic_data['balance_of_trade_lag6']

        }])

        pred_log = price_model.predict(
            input_data
        )

        pred_real = np.expm1(
            pred_log[0]
        )

        return {
            "predicted_price": round(
                pred_real,
                0
            )
        }

    except Exception as e:

        return {
            "error": str(e)
        }, 400

# =====================================================
# RUN
# =====================================================

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )

