# LUXE E-Commerce Store

A full-stack e-commerce application built with Django (backend) and HTML/CSS/JS (frontend).

## Features
- Product listings with categories & search
- Product detail pages
- Shopping cart (works for guests too)
- User registration & login (token-based auth)
- Checkout & order processing
- Order history
- User profile management
- Django Admin panel

## Setup & Run

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Apply migrations
```bash
python manage.py migrate
```

### 3. (Optional) Load sample data
```bash
python manage.py shell < seed_data.py
```

### 4. Create superuser
```bash
python manage.py createsuperuser
```

### 5. Run the server
```bash
python manage.py runserver
```

Visit: http://127.0.0.1:8000

Admin panel: http://127.0.0.1:8000/admin/
  - Username: admin | Password: admin123 (if you ran seed data)

## Project Structure
```
ecommerce_project/
├── ecommerce_project/
│   ├── settings.py       ← Django config
│   └── urls.py           ← Root URL routing
├── store/
│   ├── models.py         ← DB models (Product, Order, Cart, User...)
│   ├── views.py          ← API views (REST endpoints)
│   ├── serializers.py    ← DRF serializers
│   ├── urls.py           ← API URLs (/api/...)
│   ├── frontend_urls.py  ← Frontend page URLs
│   └── admin.py          ← Admin config
├── templates/
│   ├── base.html         ← Navbar + layout
│   ├── index.html        ← Home page
│   ├── products.html     ← Product listing
│   ├── product_detail.html
│   ├── cart.html
│   ├── checkout.html
│   ├── orders.html
│   ├── login.html
│   ├── register.html
│   └── profile.html
├── static/
│   ├── css/style.css     ← All styles
│   └── js/api.js         ← API helper + auth
├── requirements.txt
└── manage.py
```

## API Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register/ | Register |
| POST | /api/auth/login/ | Login |
| POST | /api/auth/logout/ | Logout |
| GET/PUT | /api/auth/profile/ | User profile |
| GET | /api/products/ | List products |
| GET | /api/products/:id/ | Product detail |
| GET | /api/categories/ | List categories |
| GET | /api/cart/ | View cart |
| POST | /api/cart/add/ | Add to cart |
| PUT | /api/cart/update/:id/ | Update cart item |
| DELETE | /api/cart/remove/:id/ | Remove cart item |
| DELETE | /api/cart/clear/ | Clear cart |
| POST | /api/orders/create/ | Place order |
| GET | /api/orders/ | Order history |
| GET | /api/orders/:id/ | Order detail |
