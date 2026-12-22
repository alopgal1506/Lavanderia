from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Usuario, EntradaLavanderia, SalidaLavanderia, Prestado, Devuelto
# Register your models here.
admin.site.register(Usuario, UserAdmin)
admin.site.register(EntradaLavanderia)
admin.site.register(SalidaLavanderia)
admin.site.register(Prestado)
