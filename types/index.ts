export interface Meal {
  id: number;
  name: string;
  desc: string;
  image: string;
  tag: string;
  time: string;
  kcal: string;
  nutrients: string[];
}

export interface MealTime {
  time: string;
  icon: string;
  name: string;
  desc: string;
  kcal: string;
}

export interface WeeklyPlanDay {
  day: string;
  icon: string;
  kcal: string;
  meals: MealTime[];
}

export interface Principle {
  icon: string;
  title: string;
  desc: string;
}

export interface Tip {
  num: string;
  title: string;
  desc: string;
}

export type MealsData = {
  breakfast: Meal[];
  lunch: Meal[];
  dinner: Meal[];
  snacks: Meal[];
};
