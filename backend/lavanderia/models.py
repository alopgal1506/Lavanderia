from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone


class Usuario(AbstractUser):
    ROLES = [('admin', 'Administrador'), ('trabajador', 'Trabajador')]
    rol = models.CharField(max_length=20, choices=ROLES, default='trabajador')

    def save(self, *args, **kwargs):
        if self.is_superuser:
            self.rol = 'admin'
        super().save(*args, **kwargs)

    def __str__(self):
        return self.username


class EntradaLavanderia(models.Model):
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    cantidad = models.PositiveIntegerField()
    fecha = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f'Entrada: {self.cantidad} toallas'


class SalidaLavanderia(models.Model):
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    cantidad = models.PositiveIntegerField()
    fecha = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f'Salida: {self.cantidad} toallas'


class Prestado(models.Model):
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    cantidad = models.PositiveIntegerField(default=1)
    nombre = models.CharField(max_length=200)
    telefono = models.CharField(max_length=20, blank=True)
    fecha = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f'{self.nombre}: {self.cantidad} toallas'


class Devuelto(models.Model):
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT)
    prestado = models.ForeignKey(Prestado, on_delete=models.PROTECT)
    cantidad = models.PositiveIntegerField(default=1)
    fecha = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f'Devuelto: {self.cantidad} de {self.prestado}'