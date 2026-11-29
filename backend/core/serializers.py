# S1-6 + S1-8: Registration serializer with field validation and duplicate-email check
from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

VALID_ROLES = ['OWNER', 'TECHNICIAN', 'ADMIN']


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'role']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8,
                                     error_messages={'min_length': 'Password must be at least 8 characters long.'})

    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'password', 'role']

    def validate_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError('Please enter your full name.')
        return value

    def validate_email(self, value):
        value = value.strip().lower()
        # PB-003: duplicate email is rejected with a clear, non-technical message.
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                'An account with this email already exists. Please log in or use a different email.')
        return value

    def validate_role(self, value):
        if value not in VALID_ROLES:
            raise serializers.ValidationError('Please choose a valid role: OWNER, TECHNICIAN or ADMIN.')
        return value

    def create(self, validated_data):
        # username is kept equal to email so session login works with the email address.
        user = User(
            username=validated_data['email'],
            email=validated_data['email'],
            name=validated_data['name'],
            role=validated_data.get('role', 'OWNER'),
        )
        user.set_password(validated_data['password'])
        user.save()
        return user
