from django.db import models

class NewsCategory(models.Model):
    name_uk = models.CharField(max_length=200)
    name_en = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return self.name_uk

class News(models.Model):
    title_uk = models.CharField(max_length=300)
    title_en = models.CharField(max_length=300, blank=True)
    slug = models.SlugField(unique=True)
    body_uk = models.TextField()
    body_en = models.TextField(blank=True)
    category = models.ForeignKey(NewsCategory, on_delete=models.SET_NULL, null=True)
    cover_image = models.ImageField(upload_to='news/', blank=True)
    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title_uk
