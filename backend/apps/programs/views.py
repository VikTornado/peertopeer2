from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Program
from .serializers import ProgramSerializer

class ProgramViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        return Program.objects.filter(is_active=True).order_by('order')

    def get_serializer_class(self):
        return ProgramSerializer
