export interface Game {
  id: number;
  name: string;
  background_image?: string;
  released?: string;
  playtime?: number;
  description_raw?: string;
  rating?: number;
  metacritic?: number;
  slug?: string;
  developers?: [
    {
      name: string;
    }
  ];
  publishers?: [
    {
      name: string;
    }
  ];
  genres?: [
    {
      id: number;
      name: string;
    }
  ];
}

export interface Props {
  results: Game[] | null | undefined;
  error: unknown;
  isLoading: boolean;
  onSelect: (game: Game) => void;
}

export interface InfoRowProps {
  label: string;
  value: string | number | undefined;
}

export interface GameCardProp {
  data: Game;
}
