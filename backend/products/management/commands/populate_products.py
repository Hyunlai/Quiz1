"""
Django Management Command to Populate Sample Mango Products Data

This command creates sample products in the database.
It's a great way to seed initial data without manually adding each product!

How to use:
    python manage.py populate_products

What it does:
    1. Checks if products already exist (prevents duplicates)
    2. Creates 6 mango beverage products
    3. Adds prices for each product (16 oz and 22 oz sizes)
    4. Adds additives for each product
    5. Prints success/error messages

Why this is useful:
    - Quickly populate database for testing
    - Reproducible data setup
    - Great for learning Django ORM (Object-Relational Mapping)
    - Can be version controlled and shared with team
"""

from django.core.management.base import BaseCommand
from products.models import Product, ProductPrice, ProductAdditive


class Command(BaseCommand):
    """
    Django Management Command Class
    
    Django looks for a Command class in management commands.
    The handle() method is what gets executed when you run the command.
    """
    
    # This text shows up when you run: python manage.py help populate_products
    help = 'Populate the database with sample mango beverage products'

    def handle(self, *args, **options):
        """
        Main method that runs when the command is executed.
        
        Args:
            *args: Additional arguments passed to the command
            **options: Options passed to the command (like --clear, --count, etc.)
        """
        
        self.stdout.write(self.style.SUCCESS('🥭 Starting Mr. Mango Product Population...'))
        
        # =============================================
        # SAMPLE DATA - This is what we'll add to DB
        # =============================================
        products_data = [
            {
                'name': 'Mango Classic',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'Our signature classic mango drink blended with silky smooth mango puree, topped with free nata de coco and extra pearl for the ultimate texture experience.',
                'image_url': '/img/mangoclassic.jpg',
                'rating': 5,
                'reviews': 234,
                'calories': '220 cal (16oz)',
                'popular': True,
                'prices': {'16 oz': 100, '22 oz': 120},
                'additives': ['Nata de Coco', 'Pearl', 'Mango Puree']
            },
            {
                'name': 'Mango Overload',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'Double the mango, double the freshness! This premium blend features twice the mango puree for an intense, fruity flavor that mango lovers crave.',
                'image_url': '/img/mangooverload.jpg',
                'rating': 5,
                'reviews': 189,
                'calories': '280 cal (16oz)',
                'popular': True,
                'prices': {'16 oz': 140, '22 oz': 160},
                'additives': ['Double Mango Puree', 'Nata de Coco', 'Pearl']
            },
            {
                'name': 'Mango Oreo Overload',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'A match made in heaven! Creamy, crunchy Oreo biscuits perfectly complement the sweet, tangy mango flavor for a dessert-like experience.',
                'image_url': '/img/mangooreo.jpg',
                'rating': 4,
                'reviews': 156,
                'calories': '310 cal (16oz)',
                'popular': False,
                'prices': {'16 oz': 140, '22 oz': 160},
                'additives': ['Oreo Crumbles', 'Nata de Coco', 'Pearl']
            },
            {
                'name': 'Mango Graham',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'Enjoy the delightful crunch of graham crackers mixed with smooth mango goodness. A local favorite that combines childhood memories with premium fruit.',
                'image_url': '/img/mangograham.jpg',
                'rating': 5,
                'reviews': 201,
                'calories': '290 cal (16oz)',
                'popular': True,
                'prices': {'16 oz': 140, '22 oz': 160},
                'additives': ['Graham Crumbles', 'Nata de Coco', 'Pearl']
            },
            {
                'name': 'Mango Strawberry',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'A harmonious blend of tropical mango with sweet strawberry. Perfect for those who want a balanced, refreshing drink with layered flavors.',
                'image_url': '/img/mangostrawberry.jpg',
                'rating': 4,
                'reviews': 178,
                'calories': '240 cal (16oz)',
                'popular': False,
                'prices': {'16 oz': 110, '22 oz': 140},
                'additives': ['Strawberry Puree', 'Nata de Coco', 'Pearl']
            },
            {
                'name': 'Mango Cheese',
                'description': 'Free Nata and Extra Pearl',
                'full_description': 'Rich and creamy cheese foam floats on top of fresh mango bliss. This Korean-inspired treat offers a unique sweet and tangy flavor combination.',
                'image_url': '/img/mangocheese.jpg',
                'rating': 5,
                'reviews': 267,
                'calories': '320 cal (16oz)',
                'popular': True,
                'prices': {'16 oz': 110, '22 oz': 140},
                'additives': ['Cheese Foam', 'Nata de Coco', 'Pearl']
            }
        ]
        
        # =============================================
        # LOOP THROUGH DATA AND CREATE PRODUCTS
        # =============================================
        created_count = 0
        
        for product_info in products_data:
            try:
                # Extract data from our sample data
                # The .pop() method removes and returns the value
                prices = product_info.pop('prices')
                additives = product_info.pop('additives')
                
                # CREATE or GET the product
                # get_or_create() returns a tuple: (object, created)
                # created is True if new, False if already exists
                product, created = Product.objects.get_or_create(
                    name=product_info['name'],
                    defaults=product_info
                )
                
                if created:
                    self.stdout.write(
                        self.style.SUCCESS(f'✅ Created: {product.name}')
                    )
                    created_count += 1
                else:
                    self.stdout.write(
                        self.style.WARNING(f'⚠️  Already exists: {product.name}')
                    )
                
                # ===== ADD PRICES =====
                # Loop through sizes and create price objects
                for size, price in prices.items():
                    # Similar to get_or_create() - get or create if not exists
                    ProductPrice.objects.get_or_create(
                        product=product,
                        size=size,
                        defaults={'price': price}
                    )
                
                # ===== ADD ADDITIVES =====
                # Loop through additives and create additive objects
                for additive_name in additives:
                    ProductAdditive.objects.get_or_create(
                        product=product,
                        name=additive_name
                    )
                
            except Exception as e:
                # If something goes wrong, catch the error and show it
                self.stdout.write(
                    self.style.ERROR(f'❌ Error creating {product_info.get("name", "unknown")}: {str(e)}')
                )
        
        # =============================================
        # FINAL MESSAGE
        # =============================================
        self.stdout.write(
            self.style.SUCCESS(f'\n✨ Population complete! Created {created_count} new products.')
        )
