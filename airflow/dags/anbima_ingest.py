import base64
import requests
import os
from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime

ANBIMA_API_URL = "https://api.anbima.com.br/feed/fundos/v2/fundos"

def get_access_token():
    client_id = os.getenv("ANBIMA_CLIENT_ID")
    client_secret = os.getenv("ANBIMA_CLIENT_SECRET")
    url = "https://api.anbima.com.br/oauth/access-token"
    auth_str = f"{client_id}:{client_secret}"
    b64_auth = base64.b64encode(auth_str.encode()).decode()
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Basic {b64_auth}"
    }
    data = {"grant_type": "client_credentials"}
    response = requests.post(url, headers=headers, json=data)
    response.raise_for_status()
    token = response.json()["access_token"]
    return token

def fetch_anbima_data():
    access_token = get_access_token()
    url = ANBIMA_API_URL
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {access_token}"
    }
    response = requests.get(url, headers=headers)
    response.raise_for_status()
    print(response.json())

with DAG(
    dag_id="anbima_ingest",
    start_date=datetime(2023, 1, 1),
    schedule_interval="@daily",
    catchup=False,
) as dag:
    fetch_task = PythonOperator(
        task_id="fetch_anbima_data",
        python_callable=fetch_anbima_data,
    )
