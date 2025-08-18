export interface ICar {
  name: string;
  price: number | string;
  brand: string;
  color: string;
  releaseDate: string;
  power: number | string;
}
export type ICarResponse = ICar & {
  id: number;
  created_at: string;
  updated_at: string;
};
