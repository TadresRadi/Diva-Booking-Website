from django.core.management.base import BaseCommand
from pages.models.facility import Facility


class Command(BaseCommand):
    help = "Seed database with default facilities"

    def handle(self, *args, **options):
        facilities = [
            "restaurant", "room_service", "spa", "fitness_centre", "garden",
            "terrace", "non_smoking_rooms", "airport_shuttle", "family_rooms",
            "free_wifi", "air_conditioning", "water_park", "ev_charging",
            "swimming_pool", "beach", "electric_kettle", "tea_coffee_maker",
            "dining_area", "microwave"
        ]

        created_count = 0
        for f in facilities:
            obj, created = Facility.objects.get_or_create(facility_name=f)
            if created:
                created_count += 1

        self.stdout.write(
            self.style.SUCCESS(f"✅ Done! {created_count} new facilities added.")
        )