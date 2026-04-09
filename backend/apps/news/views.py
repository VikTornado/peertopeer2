from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from .models import News, NewsCategory
from .serializers import NewsSerializer, NewsDetailSerializer, NewsCategorySerializer

class NewsViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = 'slug'
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        return News.objects.filter(is_published=True).order_by('-published_at')

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return NewsDetailSerializer
        return NewsSerializer

    @action(detail=False, methods=['GET'])
    def categories(self, request):
        categories = NewsCategory.objects.all()
        serializer = NewsCategorySerializer(categories, many=True)
        return Response(serializer.data)
