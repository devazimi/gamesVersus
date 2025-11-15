export interface Game {
  id: number;
  name: string;
  background_image: string;
  released: string;
}

export interface Props {
  results: Game[] | null | undefined;
  error: unknown;
  isLoading: boolean;
  onSelect: (name: string) => void;
}