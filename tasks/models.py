from django.db import models

# Create your models here.
class User(models.Model):
    nombre  = models.CharField(max_length=50)
    password = models.CharField(max_length=50)


    def __str__ (self):
        return self.nombre 




class Carro(models.Model):
    placa = models.CharField(max_length=20, unique=True)
    color = models.CharField(max_length=50)
    fecha_ingreso = models.DateField()

    def __str__(self):
        return self.placa



class Ciudad(models.Model):
    nombre = models.CharField(max_length=100)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return self.nombre


class Viaje(models.Model):
    carro = models.ForeignKey(Carro, on_delete=models.CASCADE)
    ciudad_origen = models.ForeignKey(
        Ciudad, on_delete=models.CASCADE, related_name='origen_viajes'
    )
    ciudad_destino = models.ForeignKey(
        Ciudad, on_delete=models.CASCADE, related_name='destino_viajes'
    )
    tiempo_horas = models.FloatField()
    fecha = models.DateField()

    def __str__(self):
        return f"{self.carro.placa} | {self.ciudad_origen} → {self.ciudad_destino}"