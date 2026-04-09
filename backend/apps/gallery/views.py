from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import GalleryAlbum
from .serializers import GalleryAlbumSerializer

class GalleryAlbumViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        return GalleryAlbum.objects.filter(is_visible=True).order_by('-date')
    
    def get_serializer_class(self):
        return GalleryAlbumSerializer
