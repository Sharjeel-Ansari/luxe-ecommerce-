from django.urls import path
from django.views.generic import TemplateView

urlpatterns = [
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
    path('products/', TemplateView.as_view(template_name='products.html'), name='products'),
    path('product/<int:pk>/', TemplateView.as_view(template_name='product_detail.html'), name='product-detail-page'),
    path('cart/', TemplateView.as_view(template_name='cart.html'), name='cart-page'),
    path('checkout/', TemplateView.as_view(template_name='checkout.html'), name='checkout'),
    path('orders/', TemplateView.as_view(template_name='orders.html'), name='orders'),
    path('login/', TemplateView.as_view(template_name='login.html'), name='login-page'),
    path('register/', TemplateView.as_view(template_name='register.html'), name='register-page'),
    path('profile/', TemplateView.as_view(template_name='profile.html'), name='profile-page'),
]
