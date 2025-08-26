from rest_framework import serializers
from pages.serializers.images import HotelPhotoSerializer 
from pages. serializers.room import RoomSerializer
from pages.serializers.review import ReviewSerializer
from pages.serializers.detailes import DetailsSerializer

from pages. serializers.facility import FacilitySerializer
from pages.models.hotel import Hotel


class HotelDetailSerializer(serializers.ModelSerializer):
    hotel_images = HotelPhotoSerializer(many=True, read_only=True)
    rooms = RoomSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    details = DetailsSerializer(read_only=True)
    facilities = serializers.SerializerMethodField()  # للعرض

    class Meta:
        model = Hotel
        fields = '__all__'

    def get_facilities(self, obj):
        return [f.get_facility_name_display() for f in obj.facilities.all()]
    

    class Meta:
        model = Hotel
        fields = '__all__'

   
