from django.urls import path
from . import views

urlpatterns = [
    path('usuarios/', views.usuario_list, name='usuario_list'),
    path('entradas/', views.entradas_list, name='entradas_list'),
    path('salidas/', views.salidas_list, name='salidas_list'),
    path('prestados/', views.prestados_list, name='prestados_list'),
    path('devueltas/', views.devueltas_list, name='devueltas_list'),
]