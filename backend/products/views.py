from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product, ProductRating
from .serializers import ProductListSerializer, ProductDetailSerializer, ProductDetailWithRatingsSerializer, ProductRatingSerializer
import base64
import os
from django.conf import settings


@api_view(['GET'])
def api_routes(request):
    """
    API Routes View - Returns all available endpoints
    """
    routes = {
        'status': 'success',
        'message': 'Mr. Mango API - Mango Beverage Ordering System',
        'endpoints': {
            'List Products': {
                'method': 'GET',
                'url': '/api/products/',
                'description': 'Get all mango beverage products'
            },
            'Product Detail': {
                'method': 'GET',
                'url': '/api/products/<id>/',
                'description': 'Get detailed information about a specific product'
            },
            'API Routes': {
                'method': 'GET',
                'url': '/api/',
                'description': 'Get list of all available API endpoints'
            }
        },
        'example_responses': {
            'product_list': {
                'id': 1,
                'name': 'Mango Classic',
                'description': 'Free Nata and Extra Pearl',
                'image_url': 'https://example.com/mangoclassic.jpg',
                'rating': 5,
                'reviews': 234,
                'popular': True,
                'prices': {
                    '16 oz': 100,
                    '22 oz': 120
                },
                'additives': [
                    {'id': 1, 'name': 'Nata de Coco'},
                    {'id': 2, 'name': 'Pearl'}
                ]
            },
            'product_detail': {
                'id': 1,
                'name': 'Mango Classic',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'Our signature classic mango drink...',
                'image_url': 'https://example.com/mangoclassic.jpg',
                'rating': 5,
                'reviews': 234,
                'calories': '220 cal (16oz)',
                'popular': True,
                'prices': {
                    '16 oz': 100,
                    '22 oz': 120
                },
                'additives': [
                    {'id': 1, 'name': 'Nata de Coco'},
                    {'id': 2, 'name': 'Pearl'}
                ],
                'created_at': '2025-12-20T07:13:24Z',
                'updated_at': '2025-12-20T07:13:24Z'
            }
        }
    }
    return Response(routes, status=status.HTTP_200_OK)


@api_view(['GET'])
def product_list(request):
    """
    List View - Returns all products
    """
    try:
        products = Product.objects.all()
        serializer = ProductListSerializer(products, many=True, context={'request': request})
        
        response_data = {
            'status': 'success',
            'count': products.count(),
            'data': serializer.data
        }
        return Response(response_data, status=status.HTTP_200_OK)
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def product_detail(request, pk):
    """
    Detail View - Returns specific product by ID with ratings
    """
    try:
        product = Product.objects.get(pk=pk)
        serializer = ProductDetailWithRatingsSerializer(product, context={'request': request})
        
        response_data = {
            'status': 'success',
            'data': serializer.data
        }
        return Response(response_data, status=status.HTTP_200_OK)
    except Product.DoesNotExist:
        return Response(
            {'status': 'error', 'message': f'Product with ID {pk} not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
def create_product(request):
    """
    Create Product - Admin-only endpoint to add new mango beverages
    
    This endpoint is only for admins! Regular users cannot access it.
    
    Expected JSON format:
    {
        "admin_key": "mr_mango_admin_2025",
        "name": "Mango Passion",
        "description": "Mango with passion fruit",
        "full_description": "A delicious blend of...",
        "image_data": "data:image/png;base64,iVBORw0KGgo...", (optional - base64 encoded image)
        "calories": "250 cal (16oz)",
        "rating": 5,
        "reviews": 0,
        "popular": false,
        "prices": {"16 oz": 150, "22 oz": 180},
        "additives": ["Pearl", "Jelly"]
    }
    """
    try:
        admin_key = request.data.get('admin_key')
        if admin_key != 'mr_mango_admin_2025':
            return Response(
                {'status': 'error', 'message': 'Unauthorized. Admin access required.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        name = request.data.get('name')
        description = request.data.get('description')
        full_description = request.data.get('full_description')
        image_data = request.data.get('image_data')
        calories = request.data.get('calories', '0 cal')
        rating = request.data.get('rating', 5)
        reviews = request.data.get('reviews', 0)
        popular = request.data.get('popular', False)
        prices = request.data.get('prices', {})
        additives = request.data.get('additives', [])
        
        if not all([name, description, full_description]):
            return Response(
                {'status': 'error', 'message': 'Missing required fields: name, description, full_description'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        image_url = '/img/mangoclassic.jpg'  # Default image
        if image_data:
            try:
                if image_data.startswith('data:'):
                    header, encoded = image_data.split(',', 1)
                    mime_type = header.split(';')[0].split(':')[1]
                    extension = mime_type.split('/')[1]
                else:
                    encoded = image_data
                    extension = 'jpg'
                
                image_binary = base64.b64decode(encoded)
                
                uploads_dir = os.path.join(settings.BASE_DIR, 'products', 'uploads')
                os.makedirs(uploads_dir, exist_ok=True)
                
                filename = f"{name.lower().replace(' ', '_')}_{Product.objects.count() + 1}.{extension}"
                file_path = os.path.join(uploads_dir, filename)
                
                with open(file_path, 'wb') as f:
                    f.write(image_binary)
                
                image_url = f'/uploads/{filename}'
                
            except Exception as e:
                print(f"Error saving image: {str(e)}")
                image_url = '/img/mangoclassic.jpg'
        
        # Create the product
        product = Product.objects.create(
            name=name,
            description=description,
            full_description=full_description,
            image_url=image_url,
            calories=calories,
            rating=int(rating),
            reviews=int(reviews),
            popular=bool(popular)
        )
        
        for size, price in prices.items():
            from .models import ProductPrice
            ProductPrice.objects.create(
                product=product,
                size=size,
                price=float(price)
            )
        for additive_name in additives:
            from .models import ProductAdditive
            ProductAdditive.objects.create(
                product=product,
                name=additive_name
            )
        
        serializer = ProductDetailSerializer(product, context={'request': request})
        return Response(
            {'status': 'success', 'message': f'Product "{name}" created successfully!', 'data': serializer.data},
            status=status.HTTP_201_CREATED
        )
    
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['DELETE'])
def delete_product(request, pk):
    """
    Delete Product - Admin-only. Removes product and its related data.
    Expects 'admin_key' either as query param (?admin_key=...) or JSON body.
    """
    try:
        admin_key = request.query_params.get('admin_key') or request.data.get('admin_key')
        if admin_key != 'mr_mango_admin_2025':
            return Response(
                {'status': 'error', 'message': 'Unauthorized. Admin access required.'},
                status=status.HTTP_403_FORBIDDEN
            )

        product = Product.objects.get(pk=pk)

        image_url = product.image_url or ''
        if image_url.startswith('/uploads/'):
            filename = image_url.replace('/uploads/', '')
            file_path = os.path.join(settings.MEDIA_ROOT, filename)
            try:
                if os.path.exists(file_path):
                    os.remove(file_path)
            except Exception as fe:
                print(f"Failed to remove file {file_path}: {fe}")
        
        product.delete()

        return Response(
            {'status': 'success', 'message': f'Product {pk} deleted'},
            status=status.HTTP_200_OK
        )
    except Product.DoesNotExist:
        return Response(
            {'status': 'error', 'message': f'Product with ID {pk} not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
def submit_rating(request):
    """
    Submit Rating - Customer can submit a rating/review for a product
    
    Expected JSON format:
    {
        "product_id": 1,
        "customer_name": "John Doe",
        "rating": 5,
        "review": "Best mango drink ever!"
    }
    """
    try:
        product_id = request.data.get('product_id')
        customer_name = request.data.get('customer_name')
        rating = request.data.get('rating')
        review = request.data.get('review', '')
        
        # Validate input
        if not all([product_id, customer_name, rating]):
            return Response(
                {'status': 'error', 'message': 'Missing required fields: product_id, customer_name, rating'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Validate rating is 1-5
        if not (1 <= int(rating) <= 5):
            return Response(
                {'status': 'error', 'message': 'Rating must be between 1 and 5'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if product exists
        try:
            product = Product.objects.get(pk=product_id)
        except Product.DoesNotExist:
            return Response(
                {'status': 'error', 'message': f'Product with ID {product_id} not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Create rating
        product_rating = ProductRating.objects.create(
            product=product,
            customer_name=customer_name,
            rating=int(rating),
            review=review
        )
        
        serializer = ProductRatingSerializer(product_rating)
        return Response(
            {'status': 'success', 'message': 'Rating submitted successfully!', 'data': serializer.data},
            status=status.HTTP_201_CREATED
        )
    
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['GET'])
def product_ratings(request, pk):
    """
    Get Ratings - Get all ratings/reviews for a specific product
    """
    try:
        product = Product.objects.get(pk=pk)
        ratings = ProductRating.objects.filter(product=product)
        serializer = ProductRatingSerializer(ratings, many=True)
        
        response_data = {
            'status': 'success',
            'product_id': pk,
            'count': ratings.count(),
            'data': serializer.data
        }
        return Response(response_data, status=status.HTTP_200_OK)
    except Product.DoesNotExist:
        return Response(
            {'status': 'error', 'message': f'Product with ID {pk} not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        return Response(
            {'status': 'error', 'message': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
