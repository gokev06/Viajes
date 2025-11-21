from rest_framework import serializers
from .models import User, Carro, Ciudad, Viaje


class TaskSerializerUser(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'


class TaskSerializerCarro(serializers.ModelSerializer):
    class Meta:
        model = Carro
        fields = '__all__'

class TaskSerializerCiudad(serializers.ModelSerializer):
    class Meta:
        model = Ciudad
        fields = '__all__'

class TaskSerializerViaje(serializers.ModelSerializer):
    class Meta:
        model = Viaje
        fields = '__all__'