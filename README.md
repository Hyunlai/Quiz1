# Mr. Mango Frontend (React)

This app lets customers browse products, view details, submit ratings, and manage a cart. It connects to a Django backend that provides product data and serves uploaded images.

Start the backend first and then the frontend.

```powershell
cd backend
py manage.py runserver
```

Install dependencies and start the React dev server.

```powershell
cd frontend
npm install
npm start
```

Admin features allow adding products with an image and deleting products from the detail page after entering the admin key. Newly uploaded images come from the backend uploads path, while sample products use local public images. Refresh the page if images fail to load and ensure the backend is available.