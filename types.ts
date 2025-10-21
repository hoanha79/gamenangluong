
export enum EnergyType {
  SOLAR = 'Mặt trời',
  WIND = 'Gió',
  HYDRO = 'Nước',
  BIOMASS = 'Sinh khối',
}

export enum LocationType {
    ROOF = 'Mái nhà',
    FIELD = 'Cánh đồng',
    RIVER = 'Sông',
    FARM = 'Nông trại'
}

export interface CityLocation {
  id: number;
  name: string;
  type: LocationType;
  allowedEnergy: EnergyType;
  installedEnergy: EnergyType | null;
  level: number;
  position: { top: string; left: string };
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface MiniGame {
    type: EnergyType;
    locationId: number;
}
