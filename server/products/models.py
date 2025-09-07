from django.db import models
from django.contrib.auth.models import User


# Categories for products
class Category(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


# Products
class Product(models.Model):
    name = models.CharField(max_length=200)
    category = models.ForeignKey(
        Category, on_delete=models.SET_NULL, null=True, blank=True
    )
    price = models.FloatField()
    description = models.TextField()
    extra_data = models.JSONField(
        default=dict
    )  # flexible JSON for color, size, tags, etc.
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


# Shopping cart items
class CartItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    extra_data = models.JSONField(default=dict)  # optional: selected color, size, etc.

    def __str__(self):
        return f"{self.quantity} x {self.product.name}"


# Orders
class Order(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("processing", "Processing"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    items = models.JSONField(
        default=list
    )  # list of cart items with product ID, quantity, extra_data
    total_price = models.FloatField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} by {self.user.username}"
