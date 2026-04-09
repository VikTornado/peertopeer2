from rest_framework import serializers
from .models import News, NewsCategory

class NewsCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsCategory
        fields = '__all__'

class NewsSerializer(serializers.ModelSerializer):
    category = NewsCategorySerializer(read_only=True)
    excerpt = serializers.SerializerMethodField()

    class Meta:
        model = News
        fields = ['id', 'title_uk', 'title_en', 'slug', 'category', 'cover_image', 'excerpt', 'published_at']

    def get_excerpt(self, obj):
        return obj.body_uk[:100] + '...' if len(obj.body_uk) > 100 else obj.body_uk

class NewsDetailSerializer(serializers.ModelSerializer):
    category = NewsCategorySerializer(read_only=True)

    class Meta:
        model = News
        fields = '__all__'
