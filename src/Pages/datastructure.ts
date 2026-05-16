export interface UserProps{
    name: string;
    prof: string;
    age: number;
    dob ?: Date;
    aspirations: string[];
}

export interface House{
    street_name ?: string;
    road_number ?: number;
    city_name: string;
    country: string;
    executeSimpleLogger?(): void;
}

export type Status = "Finished" | "InProgress" | "NotStarted";

export interface ToDoList{
    workName: string;
    isCompleted?: boolean;
    status: Status;
    order: number;
}

export interface Bike{
    id: number,
    brand_name: string,
    model: string,
    engine_capacity: number,
    mileage: number,
    cost: number,
    country_of_origin: number
}