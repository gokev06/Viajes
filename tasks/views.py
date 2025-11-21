from django.shortcuts import render
from django.http import HttpResponse 
from rest_framework import viewsets
from .serializer import TaskSerializerUser, TaskSerializerCarro ,TaskSerializerCiudad, TaskSerializerViaje
from .models import User, Carro, Ciudad, Viaje
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

@api_view(['POST'])
def login_view(request):
    nombre = request.data.get('nombre')
    password = request.data.get('password')

    user = User.objects.filter(nombre=nombre, password=password).first()

    if user:
        return Response({"message": "Login correcto"}, status=status.HTTP_200_OK)
    else:
        return Response({"error": "Credenciales incorrectas"}, status=status.HTTP_401_UNAUTHORIZED)

 
class CarroView(viewsets.ModelViewSet): 
    serializer_class = TaskSerializerCarro
    queryset = Carro.objects.all()

class CiudadView(viewsets.ModelViewSet): 
    serializer_class = TaskSerializerCiudad
    queryset = Ciudad.objects.all()

class ViajeView(viewsets.ModelViewSet): 
    serializer_class = TaskSerializerViaje
    queryset = Viaje.objects.all()
 
 
 