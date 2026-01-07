# Mr. Mango Backend API

This backend is a Django REST API that serves product data to the React frontend. It contains models for products, prices, and additives, and exposes endpoints to list products, fetch details, create new items with optional image upload, and delete items for admin use.

Create and activate a virtual environment, install requirements, configure the environment file, run migrations, populate sample data, and start the server.

Set up
```powershell
cd backend
py -m venv venv
./venv/Scripts/Activate.ps1
pip install -r requirements.txt
copy .env.example .env
py manage.py migrate
py manage.py populate_products
py manage.py runserver
```

The API serves lists of products at the products endpoint and returns full details at the product detail endpoint. New products can be created by admins and uploaded images are stored and served from the uploads directory as absolute URLs. If the frontend cannot reach the backend due to CORS, ensure the frontend origin is allowed in the environment configuration. If the server fails to start, verify the virtual environment is active and dependencies are installed.
