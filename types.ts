
export interface ClothingItem {
  id: string;
  name: string;
  type: 'bra' | 'panty' | 'set' | 'outfit';
  color: string;
  material: string;
  description: string;
  previewUrl: string;
}

export type ViewType = 'front' | 'back';

export interface StylistState {
  currentMannequinUrl: string;
  isGenerating: boolean;
  selectedTop: ClothingItem | null;
  selectedBottom: ClothingItem | null;
  activeColor: string | null;
  currentView: ViewType;
  history: string[];
}
