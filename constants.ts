
import { CityLocation, EnergyType, LocationType, QuizQuestion } from './types';

export const INITIAL_CO2 = 1000;
export const INITIAL_GREEN_POINTS = 0;

export const INITIAL_CITY_LOCATIONS: CityLocation[] = [
  {
    id: 1,
    name: "Tòa nhà trung tâm",
    type: LocationType.ROOF,
    allowedEnergy: EnergyType.SOLAR,
    installedEnergy: null,
    level: 0,
    position: { top: '30%', left: '45%' },
  },
  {
    id: 2,
    name: "Cánh đồng lộng gió",
    type: LocationType.FIELD,
    allowedEnergy: EnergyType.WIND,
    installedEnergy: null,
    level: 0,
    position: { top: '25%', left: '15%' },
  },
  {
    id: 3,
    name: "Dòng sông Năng Lượng",
    type: LocationType.RIVER,
    allowedEnergy: EnergyType.HYDRO,
    installedEnergy: null,
    level: 0,
    position: { top: '65%', left: '20%' },
  },
  {
    id: 4,
    name: "Nông trại hữu cơ",
    type: LocationType.FARM,
    allowedEnergy: EnergyType.BIOMASS,
    installedEnergy: null,
    level: 0,
    position: { top: '70%', left: '60%' },
  },
  {
    id: 5,
    name: "Trường học Hướng Dương",
    type: LocationType.ROOF,
    allowedEnergy: EnergyType.SOLAR,
    installedEnergy: null,
    level: 0,
    position: { top: '50%', left: '75%' },
  },
];

export const QUIZZES: Record<EnergyType, QuizQuestion[]> = {
  [EnergyType.SOLAR]: [
    {
      question: "Tấm pin năng lượng mặt trời chuyển đổi loại năng lượng nào thành điện năng?",
      options: ["Năng lượng gió", "Quang năng (Ánh sáng mặt trời)", "Nhiệt năng", "Năng lượng hóa học"],
      correctAnswer: 1,
      explanation: "Tấm pin mặt trời chứa các tế bào quang điện có khả năng chuyển đổi trực tiếp ánh sáng mặt trời (quang năng) thành dòng điện."
    },
  ],
  [EnergyType.WIND]: [
    {
      question: "Turbine gió hoạt động hiệu quả nhất ở đâu?",
      options: ["Trong thung lũng", "Giữa các tòa nhà cao tầng", "Trên đỉnh đồi hoặc ngoài biển", "Dưới lòng đất"],
      correctAnswer: 2,
      explanation: "Turbine gió cần luồng gió mạnh và ổn định, thường có ở những khu vực trống trải như đỉnh đồi hoặc ngoài khơi."
    },
  ],
  [EnergyType.HYDRO]: [
    {
      question: "Nhà máy thủy điện tạo ra điện bằng cách nào?",
      options: ["Đun sôi nước", "Sử dụng sức chảy của dòng nước", "Sử dụng sóng biển", "Làm lạnh nước"],
      correctAnswer: 1,
      explanation: "Thủy điện khai thác thế năng của nước ở trên cao, cho nước chảy qua turbine làm quay máy phát điện để tạo ra điện."
    },
  ],
  [EnergyType.BIOMASS]: [
    {
      question: "Nguồn nào sau đây là năng lượng sinh khối?",
      options: ["Than đá", "Dầu mỏ", "Rơm rạ và chất thải nông nghiệp", "Khí tự nhiên"],
      correctAnswer: 2,
      explanation: "Năng lượng sinh khối có nguồn gốc từ các vật liệu hữu cơ như thực vật, gỗ, và chất thải động vật, nông nghiệp."
    },
  ],
};
