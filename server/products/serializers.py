from rest_framework import serializers
from .models import Product, Category, CartItem, Order


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "description"]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)  # show full category details

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "price",
            "description",
            "extra_data",
            "category",
            "created_at",
        ]


class CartItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = "__all__"


class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = "__all__"
