from django.db import models

class Program(models.Model):
    title_uk = models.CharField(max_length=200)
    title_en = models.CharField(max_length=200, blank=True)
    description_uk = models.TextField()
    description_en = models.TextField(blank=True)
    icon = models.CharField(max_length=10)
    color = models.CharField(max_length=20)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title_uk
