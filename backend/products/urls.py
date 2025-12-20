from django.urls import path
from . import views

urlpatterns = [
    path('', views.api_routes, name='api-routes'),
    path('products/', views.product_list, name='product-list'),
    path('products/create/', views.create_product, name='create-product'),
    path('products/<int:pk>/', views.product_detail, name='product-detail'),
    path('products/<int:pk>/delete/', views.delete_product, name='product-delete'),
    path('ratings/submit/', views.submit_rating, name='submit-rating'),
    path('products/<int:pk>/ratings/', views.product_ratings, name='product-ratings'),]