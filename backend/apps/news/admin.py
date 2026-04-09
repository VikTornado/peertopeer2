from django.contrib import admin
from .models import News, NewsCategory

@admin.register(NewsCategory)
class NewsCategoryAdmin(admin.ModelAdmin):
    list_display = ('name_uk', 'name_en')
    search_fields = ('name_uk', 'name_en')

@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display = ('title_uk', 'category', 'is_published', 'published_at', 'created_at')
    list_filter = ('is_published', 'category', 'created_at')
    search_fields = ('title_uk', 'title_en', 'body_uk', 'body_en')
    prepopulated_fields = {'slug': ('title_uk',)}
    date_hierarchy = 'published_at'
