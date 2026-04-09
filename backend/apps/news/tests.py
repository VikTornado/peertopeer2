from django.test import TestCase
from rest_framework.test import APIClient
from .models import News, NewsCategory

class NewsApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = NewsCategory.objects.create(name_uk="Test Category")
        self.news = News.objects.create(
            title_uk="Test News",
            slug="test-news",
            body_uk="Test body",
            category=self.category,
            is_published=True
        )

    def test_news_list(self):
        response = self.client.get('/api/v1/news/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data['results']), 1)
        self.assertEqual(response.data['results'][0]['title_uk'], 'Test News')
