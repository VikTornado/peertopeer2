from django.contrib import admin
from .models import GalleryAlbum, GalleryPhoto

class GalleryPhotoInline(admin.TabularInline):
    model = GalleryPhoto
    extra = 1

@admin.register(GalleryAlbum)
class GalleryAlbumAdmin(admin.ModelAdmin):
    list_display = ('title_uk', 'date', 'is_visible')
    list_filter = ('is_visible', 'date')
    search_fields = ('title_uk', 'title_en')
    inlines = [GalleryPhotoInline]
