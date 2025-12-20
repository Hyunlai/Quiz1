from django.db import models


class Product(models.Model):
    """
    Model for mango beverage products
    """
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    description = models.CharField(max_length=255)
    full_description = models.TextField()
    image_url = models.URLField(blank=True, null=True)
    rating = models.IntegerField(default=5)
    reviews = models.IntegerField(default=0)
    calories = models.CharField(max_length=50)
    popular = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-popular', '-reviews']
        verbose_name_plural = "Products"

    def __str__(self):
        return self.name


class ProductPrice(models.Model):
    """
    Model for product pricing by size
    """
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='prices')
    size = models.CharField(max_length=20)  # e.g., "16 oz", "22 oz"
    price = models.DecimalField(max_digits=5, decimal_places=2)

    class Meta:
        unique_together = ('product', 'size')
        verbose_name_plural = "Product Prices"

    def __str__(self):
        return f"{self.product.name} - {self.size}: ₱{self.price}"


class ProductAdditive(models.Model):
    """
    Model for product additives/ingredients
    """
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='additives')
    name = models.CharField(max_length=100)

    class Meta:
        verbose_name_plural = "Product Additives"

    def __str__(self):
        return f"{self.product.name} - {self.name}"

class ProductRating(models.Model):
    """
    Model for user ratings and reviews on products
    
    Allows customers to leave ratings and reviews on products
    This helps other customers decide what to order!
    """
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='product_ratings')
    customer_name = models.CharField(max_length=100)  # Customer's name
    rating = models.IntegerField(choices=[(i, f'{i} Star{"s" if i != 1 else ""}') for i in range(1, 6)])  # 1-5 stars
    review = models.TextField(blank=True, null=True)  # Optional review text
    created_at = models.DateTimeField(auto_now_add=True)  # When the rating was submitted

    class Meta:
        ordering = ['-created_at']  # Show newest ratings first
        verbose_name_plural = "Product Ratings"

    def __str__(self):
        return f"{self.customer_name} - {self.product.name} ({self.rating} stars)"