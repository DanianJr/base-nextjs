"use client";

import { createContext } from "react";
import { type CarouselContextProps } from "@/types/ui/carousel";

export const CarouselContext = createContext<CarouselContextProps | null>(null);
