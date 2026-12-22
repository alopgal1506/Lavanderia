from rest_framework import serializers
from .models import Usuario, EntradaLavanderia, SalidaLavanderia, Prestado, Devuelto


class UsuarioSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = Usuario
        fields = ['id', 'username', 'email', 'rol', 'password']

    def create(self, validated_data):
        password = validated_data.pop('password')
        usuario = Usuario(**validated_data)
        usuario.set_password(password)  # Encripta la contraseña
        usuario.save()
        return usuario


class EntradaLavanderiaSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')

    class Meta:
        model = EntradaLavanderia
        fields = ['id', 'usuario', 'usuario_nombre', 'cantidad', 'fecha']


class SalidaLavanderiaSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')

    class Meta:
        model = SalidaLavanderia
        fields = ['id', 'usuario', 'usuario_nombre', 'cantidad', 'fecha']


class PrestadoSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')

    class Meta:
        model = Prestado
        fields = ['id', 'usuario', 'usuario_nombre', 'cantidad', 'nombre', 'telefono', 'fecha']


class DevueltoSerializer(serializers.ModelSerializer):
    usuario_nombre = serializers.ReadOnlyField(source='usuario.username')
    prestado_nombre = serializers.ReadOnlyField(source='prestado.nombre')

    class Meta:
        model = Devuelto
        fields = ['id', 'usuario', 'usuario_nombre', 'prestado', 'prestado_nombre', 'cantidad', 'fecha']