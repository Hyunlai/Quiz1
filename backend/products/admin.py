from django.contrib import admin
from .models import Product, ProductPrice, ProductAdditive, ProductRating

class ProductPriceInline(admin.TabularInline):
    model = ProductPrice
    extra = 2
    fields = ['size', 'price']


class ProductAdditiveInline(admin.TabularInline):
    model = ProductAdditive
    extra = 3
    fields = ['name']


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = [
        'id',
        'name',
        'rating',
        'reviews',
        'popular',
        'created_at'
    ]
    list_filter = ['popular', 'rating', 'created_at']
    list_display_links = ['id', 'name']
    list_per_page = 10
    search_fields = ['name', 'description', 'full_description']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'description', 'popular')
        }),
        ('Product Details', {
            'fields': ('full_description', 'image_url', 'calories'),
            'description': 'Add more detailed info'
        }),
        ('Ratings & Reviews', {
            'fields': ('rating', 'reviews'),
            'description': 'Customer feedback and ratings'
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
            'description': 'Automatically managed'
        }),
    )
    readonly_fields = ['created_at', 'updated_at']
    inlines = [ProductPriceInline, ProductAdditiveInline]
    actions = ['mark_as_popular', 'mark_as_not_popular']
    
    @admin.action(description="Mark selected products as popular")
    def mark_as_popular(self, request, queryset):
        updated = queryset.update(popular=True)
        self.message_user(request, f'{updated} products marked as popular!')
    
    @admin.action(description="Mark selected products as not popular")
    def mark_as_not_popular(self, request, queryset):
        updated = queryset.update(popular=False)
        self.message_user(request, f'{updated} products marked as not popular!')
    ordering = ['-popular', '-reviews']


@admin.register(ProductPrice)
class ProductPriceAdmin(admin.ModelAdmin):
    list_display = ['product', 'size', 'price']
    list_filter = ['size', 'product']
    search_fields = ['product__name', 'size']
    fieldsets = (
        ('Price Information', {
            'fields': ('product', 'size', 'price')
        }),
    )


@admin.register(ProductAdditive)
class ProductAdditiveAdmin(admin.ModelAdmin):
    list_display = ['product', 'name']
    list_filter = ['product']
    search_fields = ['product__name', 'name']
    
    fieldsets = (
        ('Additive Information', {
            'fields': ('product', 'name')
        }),
    )


admin.site.site_header = "🥭 Mr. Mango Admin Dashboard"
admin.site.site_title = "Mr. Mango Admin"
admin.site.index_title = "Welcome to Mr. Mango Management Portal"
@admin.register(ProductRating)
class ProductRatingAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer_name', 'product', 'rating', 'created_at']
    list_filter = ['rating', 'product', 'created_at']
    search_fields = ['customer_name', 'product__name', 'review']
    readonly_fields = ['created_at', 'product', 'customer_name', 'rating', 'review']
    
    fieldsets = (
        ('Rating Information', {
            'fields': ('product', 'customer_name', 'rating')
        }),
        ('Review', {
            'fields': ('review',)
        }),
        ('Submission Time', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )
    
    def has_add_permission(self, request):
        return False