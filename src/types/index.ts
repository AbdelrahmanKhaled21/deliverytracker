export type DeliveryStatus = 'PENDING' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface Coordinates {
    lat: number;
    lng: number;
}

export interface Delivery {
    id: string;
    orderId: string;
    restaurant: {
        name: string;
        location: Coordinates;
    };
    customer: {
        name: string;
        address: string;
        location: Coordinates;
    };
    driver: {
        name: string;
        location: Coordinates;
    };
    status: DeliveryStatus;
    estimatedDeliveryTime: Date;
    actualDeliveryTime?: Date;
    distanceInKm: number;
    createdAt: Date;
}
