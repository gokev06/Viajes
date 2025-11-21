from django.contrib import admin
from .models import User, Carro, Ciudad, Viaje
# Register your models here.

admin.site.register(User)
admin.site.register(Carro)
admin.site.register(Ciudad)
admin.site.register(Viaje)