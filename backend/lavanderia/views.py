from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response


from .models import Usuario, EntradaLavanderia, SalidaLavanderia, Prestado, Devuelto
from .serializers import UsuarioSerializer, SalidaLavanderiaSerializer, EntradaLavanderiaSerializer, PrestadoSerializer, DevueltoSerializer


@api_view(['GET'])
def usuario_list(request):
    usuarios = Usuario.objects.all()
    serializer = UsuarioSerializer(usuarios, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def salidas_list(request):
    salidas = SalidaLavanderia.objects.all()
    serializer = SalidaLavanderiaSerializer(salidas, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def entradas_list(request):
    entrada = EntradaLavanderia.objects.all()
    serializer = EntradaLavanderiaSerializer(entrada, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def prestados_list(request):
    prestados = Prestado.objects.all()
    serializer = PrestadoSerializer(prestados, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def devueltas_list(request):
    devuelto = Devuelto.objects.all()
    serializer = DevueltoSerializer(devuelto, many=True)
    return Response(serializer.data)