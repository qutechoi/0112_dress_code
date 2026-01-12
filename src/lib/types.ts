/**
 * Weather conditions
 */
export const WEATHER_CONDITIONS = [
  { value: 'sunny', label: '맑음 ☀️', icon: '☀️' },
  { value: 'cloudy', label: '흐림 ☁️', icon: '☁️' },
  { value: 'rainy', label: '비 🌧️', icon: '🌧️' },
  { value: 'snowy', label: '눈 ❄️', icon: '❄️' },
  { value: 'windy', label: '바람 💨', icon: '💨' },
] as const;

/**
 * Temperature ranges
 */
export const TEMPERATURE_RANGES = [
  { value: 'very-cold', label: '매우 추움 (-10°C 이하)', range: '영하 10도 이하', description: 'very cold, below -10°C, freezing weather' },
  { value: 'cold', label: '추움 (-10°C ~ 5°C)', range: '영하 10도에서 5도', description: 'cold, -10°C to 5°C, winter weather' },
  { value: 'cool', label: '쌀쌀함 (5°C ~ 15°C)', range: '5도에서 15도', description: 'cool, 5°C to 15°C, autumn/spring weather' },
  { value: 'mild', label: '선선함 (15°C ~ 20°C)', range: '15도에서 20도', description: 'mild, 15°C to 20°C, pleasant weather' },
  { value: 'warm', label: '따뜻함 (20°C ~ 28°C)', range: '20도에서 28도', description: 'warm, 20°C to 28°C, comfortable weather' },
  { value: 'hot', label: '더움 (28°C 이상)', range: '28도 이상', description: 'hot, above 28°C, summer weather' },
] as const;

/**
 * Gender options
 */
export const GENDER_OPTIONS = [
  { value: 'male', label: '남성 👨', icon: '👨' },
  { value: 'female', label: '여성 👩', icon: '👩' },
] as const;

/**
 * Style options by gender
 */
export const MALE_STYLES = [
  { value: 'masculine', label: '남성스러움' },
  { value: 'urban', label: '도시적' },
  { value: 'casual', label: '캐주얼' },
  { value: 'dandy', label: '댄디' },
  { value: 'street', label: '스트릿' },
  { value: 'sporty', label: '스포티' },
  { value: 'soft', label: '부드러움' },
] as const;

export const FEMALE_STYLES = [
  { value: 'feminine', label: '여성스러움' },
  { value: 'cute', label: '귀여움' },
  { value: 'modern', label: '모던' },
  { value: 'casual', label: '캐주얼' },
  { value: 'sexy', label: '섹시함' },
  { value: 'elegant', label: '우아함' },
  { value: 'boyish', label: '보이시' },
  { value: 'street', label: '스트릿' },
  { value: 'innocent', label: '청순함' },
] as const;

export type WeatherCondition = typeof WEATHER_CONDITIONS[number]['value'];
export type TemperatureRange = typeof TEMPERATURE_RANGES[number]['value'];
export type Gender = typeof GENDER_OPTIONS[number]['value'];
export type MaleStyle = typeof MALE_STYLES[number]['value'];
export type FemaleStyle = typeof FEMALE_STYLES[number]['value'];
export type Style = MaleStyle | FemaleStyle;

/**
 * Outfit recommendation interface
 */
export interface OutfitRecommendation {
  weather: WeatherCondition;
  temperature: TemperatureRange;
  gender: Gender;
  age: number;
  styleType: Style;
  outfit: {
    top: string;
    bottom: string;
    outerwear?: string;
    accessories?: string[];
    footwear: string;
  };
  colors: string[];
  style: string;
  description: string;
}
