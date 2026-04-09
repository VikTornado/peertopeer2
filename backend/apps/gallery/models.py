from django.db import models

class GalleryAlbum(models.Model):
    title_uk = models.CharField(max_length=200)
    title_en = models.CharField(max_length=200, blank=True)
    cover = models.ImageField(upload_to='gallery/covers/')
    date = models.DateField()
    is_visible = models.BooleanField(default=True)

    def __str__(self):
        return self.title_uk

class GalleryPhoto(models.Model):
    album = models.ForeignKey(GalleryAlbum, on_delete=models.CASCADE, related_name='photos')
    image = models.ImageField(upload_to='gallery/photos/')
    caption_uk = models.CharField(max_length=300, blank=True)
    caption_en = models.CharField(max_length=300, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.album.title_uk} - Photo {self.pk}"
