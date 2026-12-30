from django.db import models
from django.contrib.auth.models import AbstractBaseUser

class User(AbstractBaseUser):
    ROLES = {
        "admin": "Admin",
        "customer": "Customer",
        "org_manager": "Organization Manager",
        "employee": "Employee"
    }
    STATUS = {
        "active": "Active",
        "inactive": "Inactive",
        "suspended": "Suspended"
    }
    email = models.EmailField(
        verbose_name="email address",
        max_length=255,
        unique=True
    )
    user_name = models.CharField(max_length=100, unique=True)
    full_name = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    password = models.CharField(max_length=255)
    status = models.CharField(max_length=10, choices=STATUS, default="active")
    role = models.CharField(max_length=20, choices=ROLES)

    USERNAME_FIELD = "user_name"
    REQUIRED_FIELDS = ["email", "full_name", "phone", "password", "role"]

    def __str__(self):
        return self.email
    