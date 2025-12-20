from rest_framework import serializers
from .models import Product, ProductPrice, ProductAdditive, ProductRating
from django.conf import settings


class ProductAdditiveSerializer(serializers.ModelSerializer):
    """
    Serializer for Product Additives
    """
    class Meta:
        model = ProductAdditive
        fields = ['id', 'name']


class ProductPriceSerializer(serializers.ModelSerializer):
    """
    Serializer for Product Prices by size
    """
    class Meta:
        model = ProductPrice
        fields = ['size', 'price']


class ProductListSerializer(serializers.ModelSerializer):
    """
    Serializer for Product List View (simplified)
    """
    prices = serializers.SerializerMethodField()
    additives = ProductAdditiveSerializer(many=True, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'description',
            'image_url',
            'rating',
            'reviews',
            'popular',
            'prices',
            'additives'
        ]

    def get_prices(self, obj):
        """
        Return prices as a dictionary {size: price}
        """
        prices_dict = {}
        for price_obj in obj.prices.all():
            prices_dict[price_obj.size] = float(price_obj.price)
        return prices_dict

    def get_image_url(self, obj):
        url = obj.image_url or ''
        request = self.context.get('request') if hasattr(self, 'context') else None
        # If served from backend uploads, build absolute URL
        if isinstance(url, str) and url.startswith('/uploads/'):
            if request:
                return request.build_absolute_uri(url)
            # Fallback to backend host
            return url
        # If already absolute or frontend static image, return as-is
        return url


class ProductRatingSerializer(serializers.ModelSerializer):
    """
    Serializer for Product Ratings
    
    This converts ProductRating objects to/from JSON
    Used when customers submit ratings on the frontend
    """
    class Meta:
        model = ProductRating
        fields = ['id', 'product', 'customer_name', 'rating', 'review', 'created_at']
        read_only_fields = ['id', 'created_at']


class ProductDetailWithRatingsSerializer(serializers.ModelSerializer):
    """
    Serializer for Product Detail View WITH customer ratings
    """
    prices = serializers.SerializerMethodField()
    additives = ProductAdditiveSerializer(many=True, read_only=True)
    product_ratings = ProductRatingSerializer(many=True, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'description',
            'full_description',
            'image_url',
            'rating',
            'reviews',
            'calories',
            'popular',
            'prices',
            'additives',
            'product_ratings',  # Include customer ratings
            'created_at',
            'updated_at'
        ]

    def get_prices(self, obj):
        """
        Return prices as a dictionary {size: price}
        """
        prices_dict = {}
        for price_obj in obj.prices.all():
            prices_dict[price_obj.size] = float(price_obj.price)
        return prices_dict

    def get_image_url(self, obj):
        url = obj.image_url or ''
        request = self.context.get('request') if hasattr(self, 'context') else None
        if isinstance(url, str) and url.startswith('/uploads/'):
            if request:
                return request.build_absolute_uri(url)
            return url
        return url

class ProductDetailSerializer(serializers.ModelSerializer):
    """
    Serializer for Product Detail View (complete information)
    """
    prices = serializers.SerializerMethodField()
    additives = ProductAdditiveSerializer(many=True, read_only=True)
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id',
            'name',
            'description',
            'full_description',
            'image_url',
            'rating',
            'reviews',
            'calories',
            'popular',
            'prices',
            'additives',
            'created_at',
            'updated_at'
        ]

    def get_prices(self, obj):
        """
        Return prices as a dictionary {size: price}
        """
        prices_dict = {}
        for price_obj in obj.prices.all():
            prices_dict[price_obj.size] = float(price_obj.price)
        return prices_dict

    def get_image_url(self, obj):
        url = obj.image_url or ''
        request = self.context.get('request') if hasattr(self, 'context') else None
        if isinstance(url, str) and url.startswith('/uploads/'):
            if request:
                return request.build_absolute_uri(url)
            return url
        return url
