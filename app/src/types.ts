import { restaurantStatusList, dietList } from "./constants";

export interface Dish {
  id: string;
  name: string;
  status: Status;
  diet?: Diet;
}

export interface Restaurant{
    id: string;
    name: string;
    address: string;
    status: Status;
    website: string;
}

export interface DataShapeRestaurant {
  filterText: string;
  restaurantList: Restaurant[];
  showNewForm: boolean;
}

export interface DataShapeDish {
  filterText: string;
  dishList: Dish[];
  showNewForm: boolean;
}

type Status = typeof restaurantStatusList[number]
type Diet = typeof dietList[number]